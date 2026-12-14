# Dhanush Portfolio

A responsive React + CSS portfolio website with light/dark themes and connected project showcases.

## Included
- NOVA, FIXORA and FOODLOOP project screenshots
- Updated FOODLOOP case-study showcase image supplied by Dhanush
- Live website links and GitHub repository links
- Clickable case-study panels describing challenge, approach, role and outcome
- About, services, capabilities and contact sections
- Responsive navigation and light/dark theme preference saved in localStorage

## Run locally
1. Install Node.js LTS.
2. Extract this ZIP and open the `dhanush-portfolio` folder in VS Code.
3. Open Terminal and run:

```bash
npm.cmd install
npm.cmd run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Before publishing
1. In `src/main.jsx`, replace both occurrences of `dhanush2002820@gmail.com` with your professional email address.
2. Check the GitHub repository links in the `projects` array and make sure each repository is public.
3. Review the project descriptions and edit them to accurately reflect your personal contribution.

## Build for deployment

```bash
npm.cmd run build
```

Vercel settings: Framework `Vite`, Build command `npm run build`, Output directory `dist`, Root directory `./`.
