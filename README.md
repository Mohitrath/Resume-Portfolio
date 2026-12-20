<h1 align="center">Mohit Kumar · City Drive</h1>

<p align="center">
  <strong>Software engineering portfolio</strong><br>
  IIIT Allahabad &nbsp;·&nbsp; B.Tech, Information Technology &nbsp;·&nbsp; Class of 2028
</p>

<p align="center">
  <a href="./Mohit-Kumar-Resume.pdf"><strong>View résumé</strong></a> &nbsp; / &nbsp;
  <a href="#featured-projects">Projects</a> &nbsp; / &nbsp;
  <a href="#run-locally">Run locally</a> &nbsp; / &nbsp;
  <a href="https://www.linkedin.com/in/mohit-kumar-a6a89031a/">LinkedIn</a>
</p>

<p align="center">
  <img src="./sunset.png" width="100%" alt="A driver stands beside a black sports car on a wet highway overlooking a city at sunset.">
</p>

I’m Mohit, an IT student at IIIT Allahabad. I build backend services, real-time web apps, and tools that use machine learning. For this portfolio, I turned my résumé into a city you can drive through.

Choose **Start drive** for a six-stop tour, or go straight to **View projects** from the home screen. On the road, click a sign to explore a stop or use the destination menu to jump ahead.

## Featured projects

| Project | What I worked on | Technologies |
| --- | --- | --- |
| [**StreamForge**](https://github.com/Mohitrath/Video-Streaming-and-Editing-) | Streamed video across a local network in one-second chunks and automated vertical MP4 exports. | Node.js, Socket.IO, FFmpeg |
| [**Kestrel Service Router**](https://github.com/Mohitrath/kestrel-service-router) | Built an API that routes service requests to seven teams, explains its choices, and flags ambiguous cases. | Python, scikit-learn, REST |
| [**DevFlow AI**](https://github.com/Mohitrath/Full-stack-internship) | Built a workspace that turns project ideas into tasks and falls back to templates when no API key is available. | Next.js, PostgreSQL, OpenAI API |
| [**Kavach**](https://github.com/Mohitrath/online-child-youth-safety-) | Contributed to an online safety prototype for teens and parents and deployed it on Vercel. | Web development, Vercel |

## Driving controls

| Action | Control |
| --- | --- |
| Accelerate or brake and reverse | <kbd>W</kbd> / <kbd>S</kbd> or <kbd>↑</kbd> / <kbd>↓</kbd> |
| Steer left or right | <kbd>A</kbd> / <kbd>D</kbd> or <kbd>←</kbd> / <kbd>→</kbd> |
| Pause or resume the guided drive | **Pause drive** / **Auto drive** |
| Continue after a stop | **Next stop** |
| Close a panel or leave the drive | <kbd>Esc</kbd> |

On a phone, use the on-screen controls. If you prefer less motion, the portfolio respects your device’s reduced-motion setting and lets you move directly between stops.

## Run locally

With Git and Python 3 installed, run these commands in a terminal.

```bash
git clone https://github.com/Mohitrath/Resume-Portfolio.git
cd Resume-Portfolio
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The portfolio runs without a build step or API keys. For static hosting, publish the repository root with [index.html](./index.html) as the entry point.

<details>
<summary><strong>How the city works</strong></summary>

- [app.js](./app.js) holds the project descriptions, six destinations, navigation, and sound controls.
- [city.js](./city.js) uses Three.js to render the road, skyline, car, and signs. A Canvas 2D renderer keeps the drive playable when WebGL 2 is unavailable.
- [style.css](./style.css) defines the layout and typography. The opening scene uses separate artwork for [desktop](./sunset.png) and [mobile](./night.png).

The repository includes license files for [Three.js](./three-license.txt), [Anton](./Anton-license.txt), [Barlow](./Barlow-license.txt), and [Inter](./Inter-license.txt).

</details>

---

<p align="center">
  <strong>Get in touch</strong><br>
  <a href="mailto:mohitrath258@gmail.com">Email</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/mohit-kumar-a6a89031a/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://github.com/Mohitrath">GitHub</a>
</p>
