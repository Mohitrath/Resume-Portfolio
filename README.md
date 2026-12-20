# Mohit Kumar | Software engineering portfolio

Explore six stops on an interactive city drive, or use the main menu to browse education, skills, projects, achievements, experience and contact details.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000). No build step or API keys are needed.

## Controls

- **Start drive** begins the guided tour. **Next stop** continues after each destination.
- Use **WASD**, the **arrow keys** or the on-screen controls to drive manually.
- Choose a destination to jump there. Click a sign to read more.
- Press **Escape** to close a panel or leave the drive.

## Deployment and editing

Serve this directory as a static site with `index.html` at the root. Keep the file names and capitalization unchanged. Edit the portfolio content in `app.js`, the driving experience in `city.js` and the theme in `style.css`.

The site uses Three.js with a Canvas fallback. The included Three.js and font license files cover the bundled third-party assets.

