# Robotics-Worldwide Radar

A visual radar, fine-grained taxonomy browser, interactive **3D Globe**, and **EDA Dashboard** for the [robotics-worldwide](https://lists.kit.edu/sympa/info/robotics-worldwide) mailing list.

## Features
- **Fine-Grained Taxonomy (5 L1 × 17 L2)**: Automatically classifies announcements into Jobs (PhD, Postdoc, Faculty, Master/REU, Industry), Meetings (Conference CFP, Workshop/Special Session, Summer School, Seminar), Journals (TOC, Special Issue CFP), News (Competition, Award, Survey, Blog), and Software.
- **Interactive 3D Globe**: Explore announcements geographically by city and country.
- **EDA & Statistics**: Weekly category trends, top research topics, top countries, upcoming deadlines board, and KST arrival heatmap.
- **Light/Dark Mode & Korean/English Toggle**: Accessible to both Korean and international researchers.
- **Zero-Server Daily Auto-Sync**: Powered by GitHub Actions + GitHub Pages.

## Privacy & Security
- Slack credentials (`SLACK_TOKEN`, `SLACK_CHANNEL_ID`) are **never committed** and are stored only in GitHub Repository Secrets.
- Internal Slack workspace URLs (`*.slack.com`), user IDs, and private email forwarding headers are stripped during static data generation (`build_static.py`).

## Deploying to GitHub Pages
1. Push this repository to GitHub (public or private).
2. In your repository, go to **Settings → Secrets and variables → Actions → New repository secret** and add:
   - `SLACK_TOKEN`: Your Slack User/Bot token (`xoxp-...` or `xoxb-...`)
   - `SLACK_CHANNEL_ID`: The channel ID receiving `robotics-worldwide` emails
3. Go to **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / folder **`/docs`** → **Save**
4. Go to **Actions → Robotics Worldwide sync → Run workflow** to verify the first automated sync. From then on, it updates automatically at minutes 09 and 39 of each hour, subject to Actions queue delays.

## Local Development
```bash
# Option 1: Static preview (same as GitHub Pages)
python3 -m http.server 8765 --directory docs

# Option 2: Live local server with 45s polling + SSE
python3 server.py
```
