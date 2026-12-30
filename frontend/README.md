# TN LegalDoc AI — Frontend

Frontend web application for the **AI-Powered Legal Document Generator for Tamil Nadu**.

## Project Overview

TN LegalDoc AI is a legal-tech SaaS platform designed to help users in Tamil Nadu generate, review, and manage legal documents such as Rental Agreements and Non-Disclosure Agreements (NDAs), supported by an AI legal assistance service.

This repository contains the **React frontend** (Phase 1 setup), architected for future integration with:
- **Backend**: Node.js + Express + PostgreSQL
- **AI Service**: Python + FastAPI + RAG + Gemini

## Technology Stack

- **React 19** (Functional Components & Hooks)
- **Vite** (Build Tool & Dev Server)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Axios** (Centralized API Client)
- **Lucide React** (Icons)

## Installation

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `VITE_API_BASE_URL` in `.env` if your backend runs on a different host/port (default: `http://localhost:5000`).

## Development Server

Start the Vite development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Run ESLint:
```bash
npm run lint
```

## Folder Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   │   └── PageShell.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   └── Navbar.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       └── Card.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── AIHelp.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MyDocuments.jsx
│   │   ├── NDAForm.jsx
│   │   ├── NotFound.jsx
│   │   ├── Preview.jsx
│   │   ├── Register.jsx
│   │   ├── RentalForm.jsx
│   │   └── Review.jsx
│   ├── services/
│   │   ├── aiService.js
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── documentService.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```
