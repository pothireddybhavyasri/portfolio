<p align="center">
  <img src="./public/readme/animated-hero.svg" alt="Pothireddy Bhavya Sri Developer Portfolio — Editorial HTML5, CSS3 & Vanilla JS Showcase." width="100%">
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-Single--File-007BA7?style=flat-square&labelColor=050505&logo=html5&logoColor=F8FAFC">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-Editorial%20Grid-00A6D6?style=flat-square&labelColor=050505&logo=css3&logoColor=F8FAFC">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-IntersectionObserver-8B5CF6?style=flat-square&labelColor=050505&logo=javascript&logoColor=F8FAFC">
  <a href="https://bhavya-sri-portfolio-three.vercel.app/"><img alt="Vercel" src="https://img.shields.io/badge/Vercel-Live-FF2D75?style=flat-square&labelColor=050505&logo=vercel&logoColor=F8FAFC"></a>
</p>

<h3 align="center">An editorial personal portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript featuring custom cursor physics, scroll reveals, and animated skill bars.</h3>

<p align="center">
  <a href="https://bhavya-sri-portfolio-three.vercel.app/"><b>https://bhavya-sri-portfolio-three.vercel.app/</b></a>
</p>

<p align="center">
  <a href="#-the-problem">The problem</a> ·
  <a href="#-the-solution">The solution</a> ·
  <a href="#-how-it-works">How it works</a> ·
  <a href="#-interactive-editorial-experience">Interactive Editorial Experience</a> ·
  <a href="#-workflow">Workflow</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-local-setup--usage">Setup</a> ·
  <a href="https://bhavya-sri-portfolio-three.vercel.app/">Live App</a>
</p>

---

## ◆ The problem

Generic resume PDFs and cookie-cutter templates fail to communicate a developer's engineering depth, live projects, and visual attention to detail.

A personal portfolio should feel fast, memorable, and intentional from the first scroll:

**How do we combine editorial typography, tactile motion, and clear project storytelling in zero-dependency frontend code?**

---

## ◆ The solution

This portfolio (`portfolio.html`) delivers a self-contained editorial showcase powered purely by HTML5, CSS3, and Vanilla JavaScript:

- Split-screen hero with editorial serif (`Playfair Display`), body (`DM Sans`), and technical monospace (`Space Mono`) pairing
- Custom trailing cursor & hover-expanding ring driven by `requestAnimationFrame`
- Scroll-triggered section reveals and animated skill-bar fills via `IntersectionObserver`
- Sticky translucent navigation bar (`#mainNav`) and parallax decorative geometry
- Structured sections for Bio, Education, Certifications, Skills, Projects, and Contact links (GitHub, LinkedIn, LeetCode, Email)

```text
Hero Split Layout & CTA
       ↓
About, Education & Certifications
       ↓
Interactive Skill Grid & Progress Bars
       ↓
Featured Projects & Repo Showcase
       ↓
Contact Links & Interactive Form
```

Packaged in a single portable `portfolio.html` file with zero npm build overhead.

---

## ◆ How it works

<p align="center">
  <b>Load → Animate Hero → Reveal Sections → Fill Skill Bars → Showcase Work → Connect</b>
</p>

<table>
<tr>
<td width="33%" valign="top">

**Custom Cursor Physics**

Smoothed `requestAnimationFrame` ring interpolation responds dynamically to interactive elements.

</td>
<td width="33%" valign="top">

**IntersectionObserver Reveals**

Triggers `.reveal` transitions and `.skill-bar-fill` animations only as sections enter the viewport.

</td>
<td width="33%" valign="top">

**Editorial Typography**

Pairs Playfair Display headlines with DM Sans copy and Space Mono metadata tags.

</td>
</tr>
<tr>
<td valign="top">

**About & Credentials**

Highlights B.Tech CSE progress, coursework, certifications, and core engineering focus areas.

</td>
<td valign="top">

**Skills & Learning Grid**

Presents interactive hover cards alongside animated proficiency meters (`#skillBars`).

</td>
<td valign="top">

**Direct Contact Hub**

Links GitHub, LinkedIn, LeetCode, Email, and an interactive message form.

</td>
</tr>
</table>

---

## ◆ Interactive Editorial Experience

All animations and layout transitions are implemented directly inside `portfolio.html` without external JS libraries:

- SVG fractalNoise paper texture overlay and warm editorial CSS custom properties (`--cream`, `--ink`, `--rust`, `--gold`, `--sage`).
- `IntersectionObserver` disconnects after animating `#skillBars` for clean runtime performance.
- Sticky navigation transitions from transparent to blurred backdrop past `80px` scroll offset.

<table>
<tr>
<td width="50%" valign="top"><img src="./public/readme/feature-illustrations/motion-observers.svg" alt="Observers & Cursor Engine" width="100%"></td>
<td width="50%" valign="top"><img src="./public/readme/feature-illustrations/editorial-design.svg" alt="Typography & Grid Craft" width="100%"></td>
</tr>
</table>

---

## ◆ Workflow

<p align="center">
  <img src="./public/readme/workflow.svg" alt="Developer Portfolio Workflow" width="100%">
</p>

Progressive observers keep initial load lightweight while activating animations smoothly as visitors explore each section.

---

## ◆ Why Developer Portfolio

Heavy single-page frameworks are often overkill for a personal portfolio that values fast load times and clean typography.

This portfolio proves that thoughtful CSS tokens, clean markup, and native browser observers create an expressive developer showcase in a single file.

**One HTML file. Zero build friction. Instant portfolio presence.**

---

## ◆ Product

### Hero & Navigation (`#hero`, `#mainNav`)

Full-viewport split hero paired with a scroll-adaptive blurred navigation header.

### About, Skills & Projects (`#about`, `#skills`)

Dark editorial bio block, hover-reveal skill cards, animated skill bars, and project highlights.

### Contact & Social Hub (`#contact`, `footer`)

Direct links to GitHub, LinkedIn, LeetCode, and Email alongside an interactive inquiry form.

---

## ◆ Technology

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (`portfolio.html`) |
| Styling | CSS3 Custom Properties, Grid, Flexbox, Keyframes |
| Interactivity | Vanilla JavaScript (`IntersectionObserver`, `requestAnimationFrame`) |
| Fonts | Google Fonts (`Playfair Display`, `DM Sans`, `Space Mono`) |
| Hosting | Vercel |

---

## ◆ Architecture

<p align="center">
  <img src="./public/readme/architecture.svg" alt="Developer Portfolio System Architecture" width="100%">
</p>

- Self-contained in `portfolio.html` (720 lines) with zero npm dependencies or bundlers.
- Deployed live at `https://bhavya-sri-portfolio-three.vercel.app/`.

---

## ◆ Local Setup & Usage

```bash
git clone https://github.com/pothireddybhavyasri/portfolio.git
cd portfolio
# Serve locally or open portfolio.html directly in any browser
python -m http.server 8080
```

---

## ◆ Live product

[**https://bhavya-sri-portfolio-three.vercel.app/**](https://bhavya-sri-portfolio-three.vercel.app/)

## ◆ Source

[**https://github.com/pothireddybhavyasri/portfolio**](https://github.com/pothireddybhavyasri/portfolio)

---

## ◆ Built with purpose

> **A developer portfolio should reflect how you build software: intentional structure, clean details, and zero unnecessary complexity.**

**One file. Clean typography. Direct storytelling.**
