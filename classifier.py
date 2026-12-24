"""Fine-grained taxonomic, topic, deadline, and geolocation classifier for robotics-worldwide posts."""

from __future__ import annotations

import html
import re
from datetime import datetime, timezone
from typing import Any

# ---------------------------------------------------------------------------
# Taxonomy definitions (5 L1 categories, 17 L2 subcategories)
# ---------------------------------------------------------------------------
TAXONOMY = {
    "Jobs": {
        "label": "Jobs & Degrees",
        "ko": "채용·학위",
        "color": "#38bdf8",
        "subcategories": {
            "PhD Position": "박사 과정 (PhD)",
            "Postdoc / Researcher": "포닥·연구원",
            "Faculty / Leadership": "교원·연구 리더",
            "Master / REU / Intern": "석사·학부 인턴/REU",
            "Industry / Engineer": "산업계·엔지니어",
        },
    },
    "Meetings": {
        "label": "Conferences & Events",
        "ko": "학회·행사",
        "color": "#a78bfa",
        "subcategories": {
            "Conference CFP": "학회 논문 모집 (CFP)",
            "Workshop / Special Session": "워크숍·특별세션·튜토리얼",
            "Summer School / Pioneers": "서머스쿨·파이오니어스",
            "Seminar / Talk": "세미나·온라인 강연",
        },
    },
    "Journals": {
        "label": "Journals & Publications",
        "ko": "저널·출판",
        "color": "#34d399",
        "subcategories": {
            "Journal TOC": "저널 최신호 목차 (TOC)",
            "Special Issue CFP": "스페셜 이슈·특집호 CFP",
        },
    },
    "News": {
        "label": "Community & Awards",
        "ko": "커뮤니티·대회·수상",
        "color": "#fbbf24",
        "subcategories": {
            "Competition / Challenge": "로보틱스 대회·챌린지",
            "Award / Thesis Prize": "학위논문상·어워드",
            "Working Group / Survey": "워킹그룹·설문·봉사",
            "Blog / Hardware / Misc": "블로그·하드웨어·소식",
        },
    },
    "Software": {
        "label": "Software & Open Source",
        "ko": "소프트웨어·오픈소스",
        "color": "#fb7185",
        "subcategories": {
            "Open-Source / Simulator": "오픈소스·시뮬레이터·툴",
        },
    },
}

# ---------------------------------------------------------------------------
# Research Topics (keyword regexes)
# ---------------------------------------------------------------------------
TOPIC_PATTERNS: list[tuple[str, str]] = [
    ("VLA / Foundation Models", r"\b(vla|vision[- ]language[- ]action|foundation model|embodied ai|large language model|llm|vlm|world model)\b"),
    ("Robot Learning / RL", r"\b(robot learning|reinforcement learning|imitation learning|deep learning|machine learning|policy learning|sim[- ]?to[- ]?real|sim2real)\b"),
    ("Manipulation & Grasping", r"\b(manipulat\w+|grasp\w+|dexterous|tactile|bimanual|pick[- ]and[- ]place|end[- ]effector)\b"),
    ("Aerial / UAV", r"\b(aerial|uav|uavs|drone|drones|quadrotor|multirotor|flying robot|aerostack|uam)\b"),
    ("Legged / Humanoid", r"\b(legged|humanoid|quadruped|biped\w*|locomotion|whole[- ]body control|exoskeleton|wearable)\b"),
    ("Navigation / SLAM", r"\b(navigation|slam|localization|mapping|path planning|motion planning|path finding|mapf|odometry|lidar|autonomous mobile)\b"),
    ("HRI / Social Robotics", r"\b(human[-– ]robot|hri|social robot\w*|assistive robot\w*|collaborative robot|cobot|rehabilitation|healthcare)\b"),
    ("Soft & Bio-Inspired", r"\b(soft robot\w*|continuum robot|bio[- ]inspired|origami|soft matter|compliant|morphing)\b"),
    ("Medical & Surgical", r"\b(surgical|medical robot\w*|clinical|endoscop\w*|catheter|biomedical)\b"),
    ("Vision & Sensing", r"\b(computer vision|event[- ]based vision|multimodal sensing|perception|3d vision|rgb[- ]?d|sensor fusion)\b"),
    ("Multi-Agent / Swarm", r"\b(multi[- ]agent|multi[- ]robot|swarm|distributed ai|fleet|cooperative)\b"),
    ("Marine / Underwater", r"\b(underwater|marine|auv|rov|bluerov|aquatic|subsea|maritime)\b"),
    ("Field & Agricultural", r"\b(agricultur\w+|construction|forest|mining|field robot\w*|off[- ]road|space robot\w*|planetary)\b"),
    ("Micro / Nano Robotics", r"\b(microrobot\w*|micro[- ]robot\w*|nanorobot\w*|magnetic actuation)\b"),
    ("Control & Mechatronics", r"\b(mechatronic\w*|robust control|optimal control|mpc|model predictive|nonlinear control|actuator|robot design)\b"),
    ("Safety / Trust / Ethics", r"\b(trust in robotics|ethical|safety|reliable autonomous|explainable|neurosymbolic|verification)\b"),
    ("Simulation & XR", r"\b(mujoco|isaac|gazebo|simulator|simulation|extended reality|virtual reality|\bxr\b|digital twin)\b"),
    ("Education & Arts", r"\b(robotics in education|arts in robotics|educational robotics|stem)\b"),
]

# ---------------------------------------------------------------------------
# Geolocation database: (pattern, city, country, country_code, lat, lng, institution_hint)
# Order matters: more specific universities & cities first, then countries.
# ---------------------------------------------------------------------------
INSTITUTION_GEO: list[tuple[str, str, str, str, float, float, str]] = [
    # South Korea
    (r"\bkaist\b", "Daejeon", "South Korea", "KR", 36.3721, 127.3604, "KAIST"),
    (r"\bdgist\b", "Daegu", "South Korea", "KR", 35.7024, 128.4567, "DGIST"),
    (r"\bseoul national|snu\b", "Seoul", "South Korea", "KR", 37.4599, 126.9519, "Seoul National University"),
    (r"\bpostech\b", "Pohang", "South Korea", "KR", 36.0142, 129.3258, "POSTECH"),
    (r"\bunist\b", "Ulsan", "South Korea", "KR", 35.5736, 129.1897, "UNIST"),
    (r"\bgist\b", "Gwangju", "South Korea", "KR", 35.2285, 126.8475, "GIST"),
    (r"\byonsei\b", "Seoul", "South Korea", "KR", 37.5658, 126.9386, "Yonsei University"),
    (r"\bkorea university\b", "Seoul", "South Korea", "KR", 37.5894, 127.0323, "Korea University"),
    # Netherlands
    (r"\btu delft|delft university\b", "Delft", "Netherlands", "NL", 52.0021, 4.3736, "TU Delft"),
    (r"\btu eindhoven|eindhoven\b", "Eindhoven", "Netherlands", "NL", 51.4486, 5.4907, "TU Eindhoven"),
    (r"\btwente\b", "Enschede", "Netherlands", "NL", 52.2392, 6.8505, "University of Twente"),
    (r"\bamsterdam|vu amsterdam|uva\b", "Amsterdam", "Netherlands", "NL", 52.3676, 4.9041, "Amsterdam"),
    # UK
    (r"\bimperial college\b", "London", "United Kingdom", "GB", 51.4988, -0.1749, "Imperial College London"),
    (r"\bucl\b|university college london", "London", "United Kingdom", "GB", 51.5246, -0.1340, "UCL"),
    (r"\bking'?s college london|\bkcl\b", "London", "United Kingdom", "GB", 51.5115, -0.1160, "King's College London"),
    (r"\bqueen mary\b", "London", "United Kingdom", "GB", 51.5241, -0.0404, "Queen Mary Univ. of London"),
    (r"\buniversity of cambridge|\bcambridge,\s*uk\b", "Cambridge", "United Kingdom", "GB", 52.2043, 0.1149, "University of Cambridge"),
    (r"\buniversity of oxford|\boxford\b", "Oxford", "United Kingdom", "GB", 51.7548, -1.2544, "University of Oxford"),
    (r"\buniversity of edinburgh|\bedinburgh\b|heriot[- ]watt", "Edinburgh", "United Kingdom", "GB", 55.9445, -3.1892, "University of Edinburgh"),
    (r"\buniversity of bristol|\bbristol\b", "Bristol", "United Kingdom", "GB", 51.4585, -2.6030, "University of Bristol"),
    (r"\buniversity of sheffield|\bsheffield\b", "Sheffield", "United Kingdom", "GB", 53.3811, -1.4701, "University of Sheffield"),
    (r"\baston university\b", "Birmingham", "United Kingdom", "GB", 52.4862, -1.8904, "Aston University"),
    (r"\bloughborough\b", "Loughborough", "United Kingdom", "GB", 52.7650, -1.2321, "Loughborough University"),
    (r"\bmanchester\b", "Manchester", "United Kingdom", "GB", 53.4668, -2.2339, "University of Manchester"),
    (r"\bleeds\b", "Leeds", "United Kingdom", "GB", 53.8067, -1.5550, "University of Leeds"),
    (r"\bsouthampton\b", "Southampton", "United Kingdom", "GB", 50.9355, -1.3960, "University of Southampton"),
    (r"\bglasgow\b", "Glasgow", "United Kingdom", "GB", 55.8721, -4.2882, "University of Glasgow"),
    (r"\bwarwick\b", "Coventry", "United Kingdom", "GB", 52.3793, -1.5615, "University of Warwick"),
    (r"\bsurrey\b", "Guildford", "United Kingdom", "GB", 51.2430, -0.5895, "University of Surrey"),
    (r"\bbirmingham\b", "Birmingham", "United Kingdom", "GB", 52.4508, -1.9305, "University of Birmingham"),
    (r"\bcranfield\b", "Cranfield", "United Kingdom", "GB", 52.0740, -0.6285, "Cranfield University"),
    (r"\blincoln\b", "Lincoln", "United Kingdom", "GB", 53.2285, -0.5476, "University of Lincoln"),
    # France
    (r"\binria\b|ens paris|sorbonne|willow", "Paris", "France", "FR", 48.8566, 2.3522, "Inria / ENS Paris"),
    (r"\bimt atlantique\b", "Nantes", "France", "FR", 47.2816, -1.5196, "IMT Atlantique"),
    (r"\blaas[- ]?cnrs|toulouse\b", "Toulouse", "France", "FR", 43.5625, 1.4773, "LAAS-CNRS"),
    (r"\bgrenoble\b", "Grenoble", "France", "FR", 45.1885, 5.7245, "Grenoble"),
    (r"\blyon\b", "Lyon", "France", "FR", 45.7640, 4.8357, "Lyon"),
    (r"\bmontpellier|lirmm\b", "Montpellier", "France", "FR", 43.6108, 3.8767, "LIRMM / Montpellier"),
    (r"\bnancy|loria\b", "Nancy", "France", "FR", 48.6921, 6.1844, "LORIA / Nancy"),
    (r"\bbordeaux\b", "Bordeaux", "France", "FR", 44.8378, -0.5792, "Bordeaux"),
    # Germany
    (r"\btu munich|\btum\b|munich|münchen|dlr\b", "Munich", "Germany", "DE", 48.1351, 11.5820, "TU Munich / DLR"),
    (r"\bkit\b|karlsruhe", "Karlsruhe", "Germany", "DE", 49.0069, 8.4037, "KIT"),
    (r"\brwth aachen|aachen\b", "Aachen", "Germany", "DE", 50.7753, 6.0839, "RWTH Aachen"),
    (r"\btu berlin|berlin\b", "Berlin", "Germany", "DE", 52.5200, 13.4050, "TU Berlin"),
    (r"\btu darmstadt|darmstadt\b", "Darmstadt", "Germany", "DE", 49.8728, 8.6512, "TU Darmstadt"),
    (r"\bstuttgart|max planck.*intelligent\b", "Stuttgart", "Germany", "DE", 48.7758, 9.1829, "Stuttgart / MPI-IS"),
    (r"\btübingen|tubingen\b", "Tübingen", "Germany", "DE", 48.5216, 9.0576, "Tübingen"),
    (r"\bfreiburg\b", "Freiburg", "Germany", "DE", 47.9990, 7.8421, "University of Freiburg"),
    (r"\bbonn\b", "Bonn", "Germany", "DE", 50.7374, 7.0982, "University of Bonn"),
    (r"\bhamburg\b", "Hamburg", "Germany", "DE", 53.5511, 9.9937, "Hamburg"),
    (r"\bdresden\b", "Dresden", "Germany", "DE", 51.0504, 13.7373, "TU Dresden"),
    (r"\bbremen|dfki\b", "Bremen", "Germany", "DE", 53.0793, 8.8017, "DFKI / Bremen"),
    (r"\bheidelberg\b", "Heidelberg", "Germany", "DE", 49.3988, 8.6724, "Heidelberg"),
    # Switzerland
    (r"\beth zurich|\bethz\b|zurich|zürich", "Zurich", "Switzerland", "CH", 47.3769, 8.5417, "ETH Zurich"),
    (r"\bepfl\b|lausanne", "Lausanne", "Switzerland", "CH", 46.5197, 6.5668, "EPFL"),
    (r"\bidsia\b|lugano", "Lugano", "Switzerland", "CH", 46.0037, 8.9511, "IDSIA"),
    (r"\bbern\b", "Bern", "Switzerland", "CH", 46.9480, 7.4474, "University of Bern"),
    # Austria
    (r"\btu wien|vienna|wien\b", "Vienna", "Austria", "AT", 48.2082, 16.3738, "TU Wien"),
    (r"\bgraz\b", "Graz", "Austria", "AT", 47.0707, 15.4395, "TU Graz"),
    (r"\bklagenfurt\b", "Klagenfurt", "Austria", "AT", 46.6247, 14.3053, "Klagenfurt"),
    # Italy
    (r"\biit\b|genoa|genova", "Genoa", "Italy", "IT", 44.4056, 8.9463, "IIT Genoa"),
    (r"\bbozen|bolzano\b", "Bozen-Bolzano", "Italy", "IT", 46.4983, 11.3548, "Bozen-Bolzano"),
    (r"\bpolitecnico di milano|milan|milano\b", "Milan", "Italy", "IT", 45.4642, 9.1900, "Politecnico di Milano"),
    (r"\bsapienza|rome|roma\b", "Rome", "Italy", "IT", 41.9028, 12.4964, "Sapienza / Rome"),
    (r"\bpisa|sant'?anna\b", "Pisa", "Italy", "IT", 43.7228, 10.4017, "Sant'Anna / Pisa"),
    (r"\bbologna\b", "Bologna", "Italy", "IT", 44.4949, 11.3426, "University of Bologna"),
    (r"\bpadova|padua\b", "Padua", "Italy", "IT", 45.4064, 11.8768, "University of Padua"),
    (r"\bturin|torino\b", "Turin", "Italy", "IT", 45.0703, 7.6869, "Politecnico di Torino"),
    (r"\bnaples|napoli\b", "Naples", "Italy", "IT", 40.8518, 14.2681, "Naples"),
    # Nordic & Baltic
    (r"\bturku\b", "Turku", "Finland", "FI", 60.4518, 22.2666, "University of Turku"),
    (r"\baalto|helsinki\b", "Helsinki", "Finland", "FI", 60.1699, 24.9384, "Aalto University"),
    (r"\btampere\b", "Tampere", "Finland", "FI", 61.4978, 23.7610, "Tampere University"),
    (r"\boulu\b", "Oulu", "Finland", "FI", 65.0121, 25.4651, "University of Oulu"),
    (r"\bkth\b|stockholm", "Stockholm", "Sweden", "SE", 59.3498, 18.0707, "KTH Stockholm"),
    (r"\bchalmers|gothenburg\b", "Gothenburg", "Sweden", "SE", 57.7089, 11.9746, "Chalmers"),
    (r"\blund\b", "Lund", "Sweden", "SE", 55.7047, 13.1910, "Lund University"),
    (r"\börebro|orebro\b", "Örebro", "Sweden", "SE", 59.2753, 15.2134, "Örebro University"),
    (r"\bntnu\b|trondheim", "Trondheim", "Norway", "NO", 63.4305, 10.3951, "NTNU"),
    (r"\boslo\b", "Oslo", "Norway", "NO", 59.9139, 10.7522, "University of Oslo"),
    (r"\bdtu\b|copenhagen", "Copenhagen", "Denmark", "DK", 55.6761, 12.5683, "DTU / Copenhagen"),
    (r"\bsdu\b|odense", "Odense", "Denmark", "DK", 55.4038, 10.4024, "SDU Odense"),
    (r"\baalborg\b", "Aalborg", "Denmark", "DK", 57.0488, 9.9217, "Aalborg University"),
    (r"\btartu\b", "Tartu", "Estonia", "EE", 58.3780, 26.7290, "University of Tartu"),
    # Spain / Portugal / Belgium / Other Europe
    (r"\bbarcelona|iri[- ]csic\b", "Barcelona", "Spain", "ES", 41.3874, 2.1686, "Barcelona"),
    (r"\bmadrid|uc3m|upm\b", "Madrid", "Spain", "ES", 40.4168, -3.7038, "Madrid"),
    (r"\bseville|sevilla\b", "Seville", "Spain", "ES", 37.3891, -5.9845, "Seville"),
    (r"\bvalencia\b", "Valencia", "Spain", "ES", 39.4699, -0.3763, "Valencia"),
    (r"\blisbon|lisboa|instituto superior t[eé]cnico\b", "Lisbon", "Portugal", "PT", 38.7223, -9.1393, "Lisbon / IST"),
    (r"\bporto\b", "Porto", "Portugal", "PT", 41.1579, -8.6291, "Porto"),
    (r"\bku leuven|leuven\b", "Leuven", "Belgium", "BE", 50.8798, 4.7005, "KU Leuven"),
    (r"\bbrussels|vub|ulb\b", "Brussels", "Belgium", "BE", 50.8503, 4.3517, "Brussels"),
    (r"\bghent\b", "Ghent", "Belgium", "BE", 51.0543, 3.7174, "Ghent University"),
    (r"\bluxembourg\b", "Luxembourg", "Luxembourg", "LU", 49.6116, 6.1319, "Univ. of Luxembourg"),
    (r"\bzagreb\b", "Zagreb", "Croatia", "HR", 45.8150, 15.9819, "Zagreb"),
    (r"\bšibenik|sibenik\b", "Šibenik", "Croatia", "HR", 43.7350, 15.8952, "Šibenik"),
    (r"\bdubrovnik\b", "Dubrovnik", "Croatia", "HR", 42.6507, 18.0944, "Dubrovnik"),
    (r"\bathens\b", "Athens", "Greece", "GR", 37.9838, 23.7275, "Athens"),
    (r"\bcyens\b|cyprus|nicosia", "Nicosia", "Cyprus", "CY", 35.1856, 33.3823, "CYENS"),
    (r"\bprague|cvut|ctu\b", "Prague", "Czechia", "CZ", 50.0755, 14.4378, "CTU Prague"),
    (r"\bwarsaw|krakow|poznan\b", "Warsaw", "Poland", "PL", 52.2297, 21.0122, "Poland"),
    (r"\bbudapest\b", "Budapest", "Hungary", "HU", 47.4979, 19.0402, "Budapest"),
    (r"\bdublin|trinity college\b", "Dublin", "Ireland", "IE", 53.3498, -6.2603, "Dublin"),
    # USA
    (r"\bmit\b|massachusetts institute", "Cambridge, MA", "United States", "US", 42.3601, -71.0942, "MIT"),
    (r"\bharvard\b", "Cambridge, MA", "United States", "US", 42.3770, -71.1167, "Harvard"),
    (r"\bboston university|northeastern\b", "Boston", "United States", "US", 42.3601, -71.0589, "Boston"),
    (r"\bcarnegie mellon|\bcmu\b|pittsburgh", "Pittsburgh", "United States", "US", 40.4433, -79.9436, "Carnegie Mellon Univ."),
    (r"\bstanford\b", "Stanford", "United States", "US", 37.4275, -122.1697, "Stanford University"),
    (r"\buc berkeley|berkeley\b", "Berkeley", "United States", "US", 37.8719, -122.2585, "UC Berkeley"),
    (r"\bcaltech\b|pasadena", "Pasadena", "United States", "US", 34.1377, -118.1253, "Caltech"),
    (r"\buc irvine|\buci\b", "Irvine", "United States", "US", 33.6405, -117.8443, "UC Irvine"),
    (r"\buc san diego|\bucsd\b|san diego", "San Diego", "United States", "US", 32.8801, -117.2340, "UC San Diego"),
    (r"\bucla\b|los angeles|usc\b", "Los Angeles", "United States", "US", 34.0522, -118.2437, "Los Angeles"),
    (r"\bnew york university|\bnyu\b|columbia university|cornell tech", "New York", "United States", "US", 40.7295, -73.9965, "NYU / NYC"),
    (r"\bcornell\b|ithaca", "Ithaca", "United States", "US", 42.4534, -76.4735, "Cornell University"),
    (r"\bvanderbilt\b|nashville", "Nashville", "United States", "US", 36.1447, -86.8027, "Vanderbilt University"),
    (r"\bnc state|north carolina state\b", "Raleigh", "United States", "US", 35.7847, -78.6821, "NC State University"),
    (r"\bcu boulder|boulder\b", "Boulder", "United States", "US", 40.0076, -105.2659, "CU Boulder"),
    (r"\bgeorgia tech|atlanta\b", "Atlanta", "United States", "US", 33.7756, -84.3963, "Georgia Tech"),
    (r"\buniversity of michigan|ann arbor\b", "Ann Arbor", "United States", "US", 42.2780, -83.7382, "University of Michigan"),
    (r"\bgrand valley\b", "Allendale, MI", "United States", "US", 42.9634, -85.8889, "Grand Valley State Univ."),
    (r"\bupenn|university of pennsylvania|philadelphia\b", "Philadelphia", "United States", "US", 39.9522, -75.1932, "UPenn"),
    (r"\bjohns hopkins|baltimore\b", "Baltimore", "United States", "US", 39.3299, -76.6205, "Johns Hopkins"),
    (r"\buniversity of washington|seattle\b", "Seattle", "United States", "US", 47.6553, -122.3035, "University of Washington"),
    (r"\but austin|austin\b", "Austin", "United States", "US", 30.2849, -97.7341, "UT Austin"),
    (r"\bpurdue\b", "West Lafayette", "United States", "US", 40.4237, -86.9212, "Purdue University"),
    (r"\buiuc\b|urbana[- ]champaign", "Urbana-Champaign", "United States", "US", 40.1020, -88.2272, "UIUC"),
    (r"\boregon state|\bosu reu\b|corvallis", "Corvallis", "United States", "US", 44.5646, -123.2620, "Oregon State University"),
    (r"\bwpi\b|worcester", "Worcester", "United States", "US", 42.2746, -71.8063, "WPI"),
    (r"\bprinceton\b", "Princeton", "United States", "US", 40.3431, -74.6551, "Princeton University"),
    (r"\byale\b", "New Haven", "United States", "US", 41.3163, -72.9223, "Yale University"),
    (r"\bduke\b", "Durham", "United States", "US", 36.0014, -78.9382, "Duke University"),
    (r"\bchicago|northwestern\b", "Chicago", "United States", "US", 41.8781, -87.6298, "Chicago"),
    (r"\bmaryland\b", "College Park", "United States", "US", 38.9869, -76.9426, "University of Maryland"),
    (r"\bvirginia tech\b", "Blacksburg", "United States", "US", 37.2284, -80.4234, "Virginia Tech"),
    (r"\btufts\b", "Medford", "United States", "US", 42.4085, -71.1183, "Tufts University"),
    (r"\bsan francisco|silicon valley\b", "San Francisco", "United States", "US", 37.7749, -122.4194, "San Francisco"),
    # Canada
    (r"\buniversity of alberta|edmonton\b", "Edmonton", "Canada", "CA", 53.5232, -113.5263, "University of Alberta"),
    (r"\bwaterloo\b", "Waterloo", "Canada", "CA", 43.4723, -80.5449, "University of Waterloo"),
    (r"\btoronto\b", "Toronto", "Canada", "CA", 43.6629, -79.3957, "University of Toronto"),
    (r"\bmcgill|montreal|montréal|mila\b", "Montreal", "Canada", "CA", 45.5048, -73.5772, "Montreal / McGill"),
    (r"\bubc\b|vancouver", "Vancouver", "Canada", "CA", 49.2606, -123.2460, "UBC / Vancouver"),
    (r"\bcalgary\b", "Calgary", "Canada", "CA", 51.0776, -114.1306, "University of Calgary"),
    (r"\bottawa\b", "Ottawa", "Canada", "CA", 45.4215, -75.6972, "Ottawa"),
    # Asia & Oceania
    (r"\btokyo\b", "Tokyo", "Japan", "JP", 35.6762, 139.6503, "Tokyo"),
    (r"\bkyoto\b", "Kyoto", "Japan", "JP", 35.0116, 135.7681, "Kyoto"),
    (r"\bosaka\b", "Osaka", "Japan", "JP", 34.6937, 135.5023, "Osaka"),
    (r"\byokohama\b", "Yokohama", "Japan", "JP", 35.4437, 139.6380, "Yokohama"),
    (r"\bnus\b|\bntu\b|singapore", "Singapore", "Singapore", "SG", 1.3521, 103.8198, "Singapore"),
    (r"\bhong kong|hkust|cuhk|hku\b", "Hong Kong", "Hong Kong", "HK", 22.3193, 114.1694, "Hong Kong"),
    (r"\bbeijing|tsinghua|peking\b", "Beijing", "China", "CN", 39.9042, 116.4074, "Beijing"),
    (r"\bshanghai\b", "Shanghai", "China", "CN", 31.2304, 121.4737, "Shanghai"),
    (r"\bshenzhen\b", "Shenzhen", "China", "CN", 22.5431, 114.0579, "Shenzhen"),
    (r"\bhangzhou\b", "Hangzhou", "China", "CN", 30.2741, 120.1551, "Hangzhou"),
    (r"\btaipei|taiwan\b", "Taipei", "Taiwan", "TW", 25.0330, 121.5654, "Taipei"),
    (r"\bsydney\b", "Sydney", "Australia", "AU", -33.8688, 151.2093, "Sydney"),
    (r"\bmelbourne|monash\b", "Melbourne", "Australia", "AU", -37.8136, 144.9631, "Melbourne"),
    (r"\bbrisbane|qut\b|queensland", "Brisbane", "Australia", "AU", -27.4705, 153.0260, "Brisbane"),
    (r"\bcanberra|anu\b", "Canberra", "Australia", "AU", -35.2809, 149.1300, "ANU / Canberra"),
    (r"\bauckland\b", "Auckland", "New Zealand", "NZ", -36.8485, 174.7633, "Auckland"),
    # Middle East & Latin America
    (r"\bkaust\b|saudi arabia", "Thuwal", "Saudi Arabia", "SA", 22.3095, 39.1047, "KAUST"),
    (r"\bmbzuai|abu dhabi|nyuad|khalifa\b", "Abu Dhabi", "UAE", "AE", 24.4539, 54.3773, "Abu Dhabi"),
    (r"\bdubai\b", "Dubai", "UAE", "AE", 25.2048, 55.2708, "Dubai"),
    (r"\btechnion|tel aviv|israel\b", "Tel Aviv", "Israel", "IL", 32.0853, 34.7818, "Israel"),
    (r"\bjoinville|udesc\b", "Joinville", "Brazil", "BR", -26.3045, -48.8487, "UDESC"),
    (r"\bsão paulo|sao paulo\b", "São Paulo", "Brazil", "BR", -23.5505, -46.6333, "São Paulo"),
    (r"\brio de janeiro\b", "Rio de Janeiro", "Brazil", "BR", -22.9068, -43.1729, "Rio de Janeiro"),
    (r"\bsantiago\b", "Santiago", "Chile", "CL", -33.4489, -70.6693, "Santiago"),
    (r"\bmexico city\b", "Mexico City", "Mexico", "MX", 19.4326, -99.1332, "Mexico City"),
    # Major Conference Venues (when city is known for that year)
    (r"\bicra\s*2027\b", "Seoul", "South Korea", "KR", 37.5665, 126.9780, "ICRA 2027"),
    (r"\biros\s*2027\b", "Vancouver", "Canada", "CA", 49.2827, -123.1207, "IROS 2027"),
]

COUNTRY_FALLBACK: list[tuple[str, str, str, float, float]] = [
    (r"\bsouth korea|republic of korea\b", "South Korea", "KR", 37.5665, 126.9780),
    (r"\bunited kingdom|\buk\b|\bengland\b|\bscotland\b|\bwales\b", "United Kingdom", "GB", 52.3555, -1.1743),
    (r"\bnetherlands|holland\b", "Netherlands", "NL", 52.1326, 5.2913),
    (r"\bgermany|deutschland\b", "Germany", "DE", 51.1657, 10.4515),
    (r"\bfrance\b", "France", "FR", 46.2276, 2.2137),
    (r"\bswitzerland\b", "Switzerland", "CH", 46.8182, 8.2275),
    (r"\bitaly|italia\b", "Italy", "IT", 41.8719, 12.5674),
    (r"\baustria\b", "Austria", "AT", 47.5162, 14.5501),
    (r"\bfinland\b", "Finland", "FI", 61.9241, 25.7482),
    (r"\bsweden\b", "Sweden", "SE", 60.1282, 18.6435),
    (r"\bnorway\b", "Norway", "NO", 60.4720, 8.4689),
    (r"\bdenmark\b", "Denmark", "DK", 56.2639, 9.5018),
    (r"\bspain\b", "Spain", "ES", 40.4637, -3.7492),
    (r"\bportugal\b", "Portugal", "PT", 39.3999, -8.2245),
    (r"\bbelgium\b", "Belgium", "BE", 50.5039, 4.4699),
    (r"\bireland\b", "Ireland", "IE", 53.1424, -7.6921),
    (r"\bcroatia\b", "Croatia", "HR", 45.1000, 15.2000),
    (r"\bgreece\b", "Greece", "GR", 39.0742, 21.8243),
    (r"\bpoland\b", "Poland", "PL", 51.9194, 19.1451),
    (r"\bczech\b", "Czechia", "CZ", 49.8175, 15.4730),
    (r"\bestonia\b", "Estonia", "EE", 58.5953, 25.0136),
    (r"\bunited states|\busa\b|\bu\.s\.a\.|\bu\.s\.", "United States", "US", 39.8283, -98.5795),
    (r"\bcanada\b", "Canada", "CA", 56.1304, -106.3468),
    (r"\bjapan\b", "Japan", "JP", 36.2048, 138.2529),
    (r"\bchina\b", "China", "CN", 35.8617, 104.1954),
    (r"\baustralia\b", "Australia", "AU", -25.2744, 133.7751),
    (r"\bnew zealand\b", "New Zealand", "NZ", -40.9006, 174.8860),
    (r"\bbrazil\b", "Brazil", "BR", -14.2350, -51.9253),
    (r"\bindia\b", "India", "IN", 20.5937, 78.9629),
    (r"\bturkey|türkiye\b", "Turkey", "TR", 38.9637, 35.2433),
    (r"\beurope|eurobotics\b", "Europe", "EU", 50.1109, 8.6821),
]

MONTHS = {
    "jan": 1, "january": 1, "feb": 2, "february": 2, "mar": 3, "march": 3,
    "apr": 4, "april": 4, "may": 5, "jun": 6, "june": 6,
    "jul": 7, "july": 7, "aug": 8, "august": 8, "sep": 9, "sept": 9, "september": 9,
    "oct": 10, "october": 10, "nov": 11, "november": 11, "dec": 12, "december": 12,
}


def clean_subject(raw_title: str) -> tuple[str, list[str]]:
    """Strip [robotics-worldwide], Subject:, and leading bracket tags."""
    s = html.unescape(raw_title or "").strip()
    s = re.sub(r"^\[robotics-worldwide\]\s*", "", s, flags=re.I)
    s = re.sub(r"^Subject:\s*", "", s, flags=re.I)
    tags: list[str] = []
    # Extract leading [tag] tokens
    while True:
        m = re.match(r"^\[([^\]]{1,40})\]\s*", s)
        if not m:
            break
        tags.append(m.group(1).strip())
        s = s[m.end():].strip()
    return s or raw_title, tags


def classify_taxonomy(raw_title: str, clean_title: str, tags: list[str], body: str) -> tuple[str, str]:
    """Return (l1_category, l2_subcategory)."""
    tag_str = " ".join(t.lower() for t in tags)
    title_l = clean_title.lower()
    head = f"{title_l} {(body or '')[:800].lower()}"

    # 1. Software
    if "software" in tag_str or re.search(r"\b(release v\d|python interface|open[- ]source package|github\.com/.*release)\b", title_l):
        return "Software", "Open-Source / Simulator"

    # 2. Journals
    if "journal" in tag_str or re.search(r"\b(table of content|\btoc\b|focused section|special issue|topical collection|science robotics|npj robotics|ra-l)\b", title_l):
        if re.search(r"\b(table of content|\btoc\b|nov-dec|jan-feb|vol\.|issue \d|science robotics \d|npj robotics)\b", title_l) and not re.search(r"\b(call for|cfp|special issue|focused section|topical collection)\b", title_l):
            return "Journals", "Journal TOC"
        return "Journals", "Special Issue CFP"

    # 3. Jobs
    if "job" in tag_str or re.search(r"\b(phd position|ph\.d\. position|phd studentship|phd opportunit|postdoc|postdoctoral|tenure[- ]track|faculty position|assistant professor|associate professor|research associate|reu:|master'?s thesis)\b", title_l):
        if re.search(r"\b(faculty|tenure[- ]track|professor|lecturer|team leader|group leader|chair|head of)\b", title_l):
            return "Jobs", "Faculty / Leadership"
        if re.search(r"\b(postdoc|postdoctoral|research associate|research fellow)\b", title_l):
            return "Jobs", "Postdoc / Researcher"
        if re.search(r"\b(phd|ph\.d\.|doctoral|studentship)\b", title_l):
            return "Jobs", "PhD Position"
        if re.search(r"\b(master|m\.?sc|reu\b|undergraduate|intern\b|internship)\b", title_l):
            return "Jobs", "Master / REU / Intern"
        if re.search(r"\b(engineer|contract|developer|industry|r&d)\b", title_l):
            return "Jobs", "Industry / Engineer"
        # Fallback check body
        if re.search(r"\b(phd|doctoral)\b", head):
            return "Jobs", "PhD Position"
        if re.search(r"\b(postdoc|postdoctoral)\b", head):
            return "Jobs", "Postdoc / Researcher"
        return "Jobs", "Postdoc / Researcher"

    # 4. News / Competitions / Awards
    if "news" in tag_str:
        if re.search(r"\b(competition|challenge|robocup|rgmc|benchmark)\b", title_l):
            return "News", "Competition / Challenge"
        if re.search(r"\b(award|prize|nomination|thesis award|nagamori|giralt)\b", title_l):
            return "News", "Award / Thesis Prize"
        if re.search(r"\b(survey|working group|volunteer|committee|questionnaire|opinion)\b", title_l):
            return "News", "Working Group / Survey"
        return "News", "Blog / Hardware / Misc"

    # Check awards/competitions even if tagged [Meetings] or [CFP]
    if re.search(r"\b(competition|challenge|robocup|rgmc)\b", title_l) and not re.search(r"\b(conference|workshop|symposium)\b", title_l):
        return "News", "Competition / Challenge"
    if re.search(r"\b(thesis award|best paper award|nagamori|giralt)\b", title_l):
        return "News", "Award / Thesis Prize"

    # 5. Meetings / Conferences / CFP
    if "meeting" in tag_str or "cfp" in tag_str or re.search(r"\b(cfp|call for|conference|workshop|symposium|summer school|winter school|tutorial|special session|pioneers|seminar|talking robotics)\b", title_l):
        if re.search(r"\b(summer school|winter school|autumn school|spring school|bootcamp|pioneers|doctoral consortium)\b", title_l):
            return "Meetings", "Summer School / Pioneers"
        if re.search(r"\b(talking robotics|seminar|webinar|colloquium|talk series|lecture series)\b", title_l):
            return "Meetings", "Seminar / Talk"
        if re.search(r"\b(workshop|special session|tutorial|minisymposium|mini-symposium|womapf|@ ?(icra|iros|rss|hri|aaai|aamas|humanoids|corl|cvpr|neurips))\b", title_l):
            return "Meetings", "Workshop / Special Session"
        return "Meetings", "Conference CFP"

    return "News", "Blog / Hardware / Misc"


def extract_topics(title: str, body: str) -> list[str]:
    """Extract matching robotics research topics."""
    text = f"{title} {(body or '')[:1500]}".lower()
    found: list[str] = []
    for topic, pattern in TOPIC_PATTERNS:
        if re.search(pattern, text):
            found.append(topic)
    return found[:5]


def extract_geo(title: str, body: str) -> dict[str, Any]:
    """Extract city, country, country_code, lat, lng, institution."""
    # Search title first (highest precision), then body snippet
    title_text = title or ""
    body_head = (body or "")[:1800]

    for search_text in (title_text, body_head):
        for pat, city, country, cc, lat, lng, inst in INSTITUTION_GEO:
            if re.search(pat, search_text, flags=re.I):
                return {
                    "city": city,
                    "country": country,
                    "country_code": cc,
                    "lat": lat,
                    "lng": lng,
                    "institution": inst,
                }

    for search_text in (title_text, body_head):
        for pat, country, cc, lat, lng in COUNTRY_FALLBACK:
            if re.search(pat, search_text, flags=re.I):
                return {
                    "city": "",
                    "country": country,
                    "country_code": cc,
                    "lat": lat,
                    "lng": lng,
                    "institution": "",
                }

    return {"city": "", "country": "", "country_code": "", "lat": None, "lng": None, "institution": ""}


def extract_deadline(title: str, body: str, post_ts: float) -> str | None:
    """Extract an ISO YYYY-MM-DD deadline if mentioned."""
    post_dt = datetime.fromtimestamp(post_ts, tz=timezone.utc)
    default_year = post_dt.year

    # Look near deadline keywords in title + first 2000 chars of body
    combined = f"{title}\n{(body or '')[:2000]}"
    # Patterns around deadline / due / extended / closes / before / by
    snippets = re.findall(
        r"(?:deadline|due|extended(?:\s+to)?|submission[s]?|apply\s+by|closing\s+date|applications?\s+close|by)[^\n.;]{0,70}",
        combined,
        flags=re.I,
    )
    if not snippets:
        return None

    date_patterns = [
        # e.g. January 15, 2027 or Jan 4, 2027 or Jan 8
        r"\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s*(\d{4}))?\b",
        # e.g. 15 January 2027 or 22 December 2026 or 31 Dec
        r"\b(\d{1,2})(?:st|nd|rd|th)?\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?(?:,?\s*(\d{4}))?\b",
        # e.g. 2027-01-15
        r"\b(202\d)-(\d{2})-(\d{2})\b",
    ]

    for snip in snippets:
        for idx, pat in enumerate(date_patterns):
            m = re.search(pat, snip, flags=re.I)
            if not m:
                continue
            try:
                if idx == 0:
                    month = MONTHS[m.group(1).lower()[:3]]
                    day = int(m.group(2))
                    year = int(m.group(3)) if m.group(3) else default_year
                elif idx == 1:
                    day = int(m.group(1))
                    month = MONTHS[m.group(2).lower()[:3]]
                    year = int(m.group(3)) if m.group(3) else default_year
                else:
                    year, month, day = int(m.group(1)), int(m.group(2)), int(m.group(3))
                # If no explicit year and parsed date is > 60 days before post date, roll to next year
                dt = datetime(year, month, day, tzinfo=timezone.utc)
                if idx in (0, 1) and not m.group(3) and (post_dt - dt).days > 60:
                    dt = datetime(year + 1, month, day, tzinfo=timezone.utc)
                if 2024 <= dt.year <= 2030:
                    return dt.strftime("%Y-%m-%d")
            except ValueError:
                continue
    return None


def extract_urls(body: str) -> list[str]:
    """Extract clean unique URLs from email body (excluding mailing list footer links)."""
    urls = re.findall(r"https?://[^\s<>\"'\)\]]+", body or "")
    cleaned: list[str] = []
    seen: set[str] = set()
    for u in urls:
        u = u.rstrip(".,;:!?")
        if any(skip in u.lower() for skip in ("lists.kit.edu", "robotics-worldwide", "urldefense.com/v3/__https://lists")):
            continue
        if u not in seen:
            seen.add(u)
            cleaned.append(u)
        if len(cleaned) >= 6:
            break
    return cleaned


def parse_slack_message(msg: dict[str, Any]) -> dict[str, Any] | None:
    """Convert a raw Slack channel message into a classified structured announcement record."""
    if msg.get("subtype") in ("channel_join", "channel_leave", "channel_topic", "channel_purpose"):
        return None
    files = msg.get("files") or []
    f0 = files[0] if files else {}
    raw_title = f0.get("subject") or f0.get("title") or msg.get("text") or ""
    if not raw_title or "has joined the channel" in raw_title:
        return None

    body = f0.get("plain_text") or f0.get("preview_plain_text") or f0.get("preview") or msg.get("text") or ""
    body = html.unescape(body).strip()
    ts_str = str(msg.get("ts", ""))
    ts_float = float(ts_str) if ts_str else 0.0
    created_iso = datetime.fromtimestamp(ts_float, tz=timezone.utc).isoformat()

    sender = ""
    if f0.get("from"):
        sender = f0["from"][0].get("name") or f0["from"][0].get("address") or ""
        sender = re.sub(r"\s*\(via robotics-worldwide.*?\)", "", sender, flags=re.I).strip()

    clean_title, tags = clean_subject(raw_title)
    l1, l2 = classify_taxonomy(raw_title, clean_title, tags, body)
    topics = extract_topics(clean_title, body)
    geo = extract_geo(clean_title, body)
    deadline = extract_deadline(clean_title, body, ts_float)
    urls = extract_urls(body)

    return {
        "ts": ts_str,
        "ts_float": ts_float,
        "created_at": created_iso,
        "raw_title": html.unescape(raw_title).strip(),
        "title": clean_title,
        "sender": sender,
        "body": body,
        "permalink": f0.get("permalink") or "",
        "l1_category": l1,
        "l2_subcategory": l2,
        "tags": tags,
        "topics": topics,
        "country": geo["country"],
        "country_code": geo["country_code"],
        "city": geo["city"],
        "institution": geo["institution"],
        "lat": geo["lat"],
        "lng": geo["lng"],
        "deadline": deadline,
        "urls": urls,
    }
