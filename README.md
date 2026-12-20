# Math3D (MathLab3D)

An interactive full-stack mathematics playground combining a PostgreSQL-backed Express 5 REST API with a Three.js 3D surface and linear-transformation lab, GSAP-animated derivations, and a 35-function 2D Function Atlas with interactive Unit Circle and Unit Hyperbola diagrams.

[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?logo=nodedotjs&logoColor=white)](#tech-stack)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111827)](#tech-stack)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](#tech-stack)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20Lab-000000?logo=threedotjs&logoColor=white)](#tech-stack)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-pg%20%2B%20Prisma-4169E1?logo=postgresql&logoColor=white)](#tech-stack)

## Table of Contents

- [Architecture & System Overview](#architecture--system-overview)
- [Project Structure](#project-structure)
- [Completed Phases & Capabilities](#completed-phases--capabilities)
- [REST API Reference](#rest-api-reference)
- [Database & Seeding](#database--seeding)
- [Local Development & Commands](#local-development--commands)
- [Configuration & Security Notes](#configuration--security-notes)
- [Roadmap](#roadmap)

---

## Architecture & System Overview

Math3D is split into two packages under `E:\math3d` (`server/` and `client/`), sharing a root `.env` fallback configuration and proxying `/api` requests from Vite (`:5173`) to Express (`:4000`) during development.

| Layer | Stack | Responsibilities |
| :--- | :--- | :--- |
| **Database & ORM** | PostgreSQL (`pg`), Prisma (`schema.prisma`), SQL init/seed scripts | Persists `topics`, `math_presets` (surface/transform modes, formulas, JS expressions, JSON `params` & `steps`, `is_custom`), `practice_problems`, and `saved_workspaces`. |
| **Backend API** | Node.js, Express 5 | Provides REST CRUD/action endpoints, built-in preset deletion guards (`403`), pool error handling, safe JSON parsing, and centralized 404/error responses. |
| **3D Viewport** | Three.js, `OrbitControls`, `MeshPhysicalMaterial` | Updates buffers in place for $z = f(x, y)$ surfaces and 3×3 linear transforms (unit cube, transformed cube/grid, basis arrows $\hat{\imath}, \hat{\jmath}, \hat{k}$, resultant vector) with live HUD telemetry (`min z`, `max z`, `f(0,0)`, `det(M)`). |
| **2D Atlas & Diagrams** | Custom HTML5 Canvas 2D, SVG | High-DPI pan/zoom graphing, crosshair telemetry, asymptote/discontinuity handling, $y = x$ inverse comparison, and interactive Unit Circle / Unit Hyperbola scrubbers. |
| **Motion & Tooling** | React 19, Vite 8, GSAP, `oxlint` | Parameter tweening, header/step/toast animations, `manualChunks` bundle splitting (`three`, `gsap`), and static linting. |

---

## Project Structure

```text
E:\math3d\
├── .env                          # Root fallback environment configuration
├── README.md
├── client/
│   ├── vite.config.js            # /api dev proxy -> :4000 & manualChunks (three, gsap)
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── index.css
│       ├── mathUtils.js
│       ├── data/
│       │   └── functionsCatalog.js
│       └── components/
│           ├── FunctionAtlas.jsx
│           ├── FunctionGraph2D.jsx
│           ├── TrigHyperbolicDiagrams.jsx
│           ├── MathViewport.jsx
│           ├── StepDerivation.jsx
│           ├── ProblemsPanel.jsx
│           └── SaveForms.jsx
└── server/
    ├── package.json
    ├── prisma/
    │   ├── schema.prisma
    │   └── seed.js
    └── src/
        └── index.js
