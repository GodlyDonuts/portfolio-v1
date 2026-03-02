# Portfolio Content Layer: Maintenance Guide

Welcome to your data-controlled portfolio. To update your site, you should almost never need to touch the `.tsx` component files. Instead, use the files in this directory.

## 📁 Source Files

### 1. [profile.ts](./profile.ts)
**Purpose**: Identity & Global Metadata.
- Update your name, role, specialization, and current focus here.
- Manage your social media links and resume path.

### 2. [skills.ts](./skills.ts)
**Purpose**: Technical Competency Matrix.
- Groups skills into categories (Systems, AI, Web, etc.).
- Add or remove skills from the arrays to see them reflect in the **Skills** section.

### 3. [projects.ts](./projects.ts)
**Purpose**: Engineering specimen Index.
- Add new project objects to the `PROJECTS` array.
- Projects added here will appear in the **Project Library**.
- Featured projects are controlled by the `FEATURED_IDS` array in `src/components/sections/FeaturedProjects.tsx`.

---

## 🚀 How to add a new project?

1. Open `src/data/projects.ts`.
2. Copy an existing project object.
3. Update the `id`, `title`, `description`, `image`, and `link`.
4. If you want it featured on the home page, add its `id` to `FEATURED_IDS` in `src/components/sections/FeaturedProjects.tsx`.

## 🛠 Pro-Tip: Visual Updates
The UI is built to be resilient. If you add a very long project title or many tags, the grid will adjust automatically (architectural precision).
