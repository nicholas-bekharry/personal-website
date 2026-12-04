# Nicholas Bekharry — Personal Portfolio

My personal portfolio website, presenting my software engineering experience, projects, technical skills, and contact information.

**[Visit the live website](https://nicholasbekharry.com/)**

![Desktop screenshot of Nicholas Bekharry's portfolio, featuring a dark theme, teal accents, and a terminal-style introduction](docs/screenshot.png)

## Built with

- React and TypeScript for the interface and typed content.
- Tailwind CSS for styling and responsive layouts.
- Vite for local development and production builds.
- Lucide React and local SVG assets for icons.
- Oxlint for linting.

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. No environment variables, API keys, or backend services are required.

```sh
npm run build    # Type-check and build the site into dist/
npm run preview  # Preview the production build locally
npm run lint     # Check the source with Oxlint
```

The production output is a static site and can be served from `dist/`.

## Design decisions

- **Dark palette with teal accents:** provides a consistent visual identity, with accent colors drawing attention to navigation, project links, and contact actions.
- **Terminal-style introduction:** reflects my interest in software and security while keeping the introduction as readable page content. It is decorative rather than an interactive terminal.
- **Single-page navigation:** lets visitors move directly between my profile, experience, projects, and contact details. A collapsible menu provides navigation on smaller screens.
- **Section components and typed data:** page sections have their own components, and repeated content lives in data arrays so adding an experience or project does not require copying markup.
- **Static delivery:** the portfolio needs no server-side application or database. Contact links open email, LinkedIn, or GitHub directly.

## Project structure

```text
src/
  App.tsx                     # Page composition and section dividers
  App.css                     # Tailwind import and shared animation styles
  components/
    Header.tsx                # Branding and desktop/mobile navigation
    Hero.tsx                  # Introduction and terminal presentation
    About.tsx                 # Personal profile
    Experience.tsx            # Experience timeline and skills layout
    ExperienceItem.tsx        # Reusable timeline entry
    Stack.tsx                 # Skills grid
    Projects.tsx              # Projects section
    ProjectCard.tsx           # Reusable project card
    Contact.tsx               # Contact information and links
    Footer.tsx                # Copyright and technology credits
  data/
    experience.ts             # Typed experience and education entries
    projects.ts               # Typed project descriptions and GitHub links
    navigation.ts             # Shared desktop/mobile navigation items
    skills.ts                 # Skill names and icons
  assets/                     # Local images and SVGs
public/                       # Favicon, robots.txt, and sitemap.xml
docs/screenshot.png           # README screenshot
```

To update projects or experience, edit the corresponding file in `src/data/`. Edit `src/data/skills.ts` for the skills grid and `src/data/navigation.ts` for navigation links. Profile and contact copy live in their section components.
