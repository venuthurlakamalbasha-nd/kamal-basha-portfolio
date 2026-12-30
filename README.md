# Venuthurla Kamal Basha — Personal Portfolio

**Data Analyst | Data Scientist | AI & GenAI Developer**

A futuristic digital intelligence lab portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Recharts, and Lucide React.

> *"Transforming Data Into Insights. Building Intelligence Through AI."*

---

## Features

- **Futuristic Editorial Design System**: Obsidian midnight surfaces, electric cyan & restrained indigo accents, hairline glass panels, and persistent **Dark / Light theme** switcher.
- **Interactive Neural Network Hero**: 60fps canvas particle constellation with mouse-reactive connections, rotating role subtitle, animated intro, and verified GitHub telemetry.
- **About & Career Progression Timeline**: Filterable timeline covering Education, QSpiders Training, Infineez Solutions Internship, and PRESTO 2K25 National Symposium 2nd Prize.
- **Technical Skills Universe**: 8 structured domains with descriptions and direct links to verified repository evidence — zero fake percentage bars.
- **Interactive Project Showcase**: Category filters across **Flagship AI Systems**, **Machine Learning**, **Data Analytics (Pandas & SQL)**, **NumPy**, and **Learning Repositories**.
- **Dedicated Project Case Study Pages (`/projects/:id`)**: Problem statements, datasets, methods, honest limitations, exact GitHub folder paths, interactive **Recharts** visualizations, and real Matplotlib output plots (`elbow.png`, `segments.png`, `predictions.png`).
- **Verified GitHub Showcase**: Direct metrics measured from the 5 public repositories on branch `main` (no fabricated stars, forks, or contributions).
- **Resume Preview & Download**: Built-in summary sheet, print styles, and downloadable PDF (`public/Venuthurla_Kamal_Basha_Resume.pdf`).
- **Accessible Contact Section**: One-click email copy, direct links, and honest form handling (API endpoint configurable in `src/data/profile.ts` with automatic `mailto:` draft fallback).

---

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS v4
- **Routing**: React Router
- **Motion**: Framer Motion
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Deployment**: Vercel (Free Hobby Plan — SPA rewrites configured in `vercel.json`)

---

## Project Structure

```text
kamal-basha-portfolio/
├── public/
│   ├── images/og-cover.jpg
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── Venuthurla_Kamal_Basha_Resume.pdf
├── src/
│   ├── assets/                 # Bespoke visuals & verified ML plots
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Skills/
│   │   ├── Projects/
│   │   ├── Resume/
│   │   ├── Contact/
│   │   ├── Footer/
│   │   └── common/
│   ├── pages/
│   │   ├── Home/
│   │   └── ProjectDetails/
│   ├── data/
│   │   ├── profile.ts          # Update LinkedIn URL & contact endpoint here
│   │   ├── experience.ts
│   │   ├── skills.ts
│   │   └── projects.ts         # Add new projects or repo links here
│   ├── hooks/
│   └── styles/
│       └── index.css           # Design tokens & dark/light themes
├── vercel.json
└── vite.config.ts
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Customization Checklist

1. **Original PDF Resume**: Replace `public/Venuthurla_Kamal_Basha_Resume.pdf` with your original exported PDF resume (same filename).
2. **LinkedIn Profile URL**: Update `linkedinUrl` in `src/data/profile.ts`.
3. **Contact Form Backend** *(optional)*: Set `contactFormEndpoint` in `src/data/profile.ts` (e.g., Formspree URL) to send emails directly instead of opening a `mailto:` draft.
4. **Pending Flagship Repositories**: Once public, add `githubUrl` (and `liveDemoUrl` if deployed) for `workmind-ai`, `stock-market-sentiment-system`, and `face-recognition-attendance` in `src/data/projects.ts`.

---

## Free Deployment (Vercel Hobby Plan)

1. Push this repository to `https://github.com/venuthurlakamalbasha-nd/kamal-basha-portfolio`.
2. Sign in to [Vercel](https://vercel.com) with GitHub and import `kamal-basha-portfolio`.
3. Framework Preset: **Vite** | Build Command: `npm run build` | Output Directory: `dist`.
4. Click **Deploy**. SPA routing and caching headers are already configured in `vercel.json`.

---

## Verified Public Repositories Referenced

- [`my_python_journey`](https://github.com/venuthurlakamalbasha-nd/my_python_journey) (`main`)
- [`my_sql_journey`](https://github.com/venuthurlakamalbasha-nd/my_sql_journey) (`main`)
- [`my_pandas_journey`](https://github.com/venuthurlakamalbasha-nd/my_pandas_journey) (`main`)
- [`My_Numpy_Journey`](https://github.com/venuthurlakamalbasha-nd/My_Numpy_Journey) (`main`)
- [`My_Machine_Learning_Journey`](https://github.com/venuthurlakamalbasha-nd/My_Machine_Learning_Journey) (`main`)
