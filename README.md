🚀 AI.WORKFORCE Student QR Verification System

A production-ready QR-based student verification platform built using React + Vite + Context API.

This system allows organizations to:

Generate unique QR codes for students

Scan QR codes to verify student authenticity

Display secure student profile details

View completed projects

View and download certificates

Prevent data tampering

Provide a professional HR-friendly interface

🌐 Live Flow
🔹 1. QR Scan

Each student has a unique QR code.

Scan QR → Opens Preview Page

🔹 2. Preview Page

Displays:

Student Photo

Name & ID

Attendance

Grade

Number of Projects

Skill Set (Color-coded tags)

Verified Badge

With 2 actions:

✅ OK (close preview)

🔎 View Full Profile

🔹 3. Full Verification Page

Displays:

Verified badge (AI.WORKFORCE Experience Centre)

Student Details

Project Overview

View Project Details

View Certificates (modal preview + download)

🔹 4. Project Detail Page

Each project shows:

Overview

Key Features

Responsibilities

Skills Demonstrated

System Architecture

With skeleton loading animation.

🧠 Tech Stack
Frontend

React (Functional Components)

React Router v6

Context API (Global State)

CSS Modules (Component-based styling)

Vite

QR & Utilities

qrcode.react

html-to-image

file-saver

Backend

Node / API Server (Cloudflare Tunnel)

Token-based verification

📁 Project Structure
aiwork-student-ui/
│
├── public/
│   ├── logo.png
│   ├── ai.jpeg
│
├── src/
│   ├── api/
│   │   └── studentApi.js
│   │
│   ├── context/
│   │   └── StudentContext.jsx
│   │
│   ├── pages/
│   │   ├── Preview.jsx
│   │   ├── Verify.jsx
│   │   ├── ProjectDetail.jsx
│   │   └── AdminBulkQR.jsx
│   │
│   ├── components/
│   │   ├── projects/
│   │   ├── certificates/
│   │   └── ui/
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── config.js
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── vite.config.js
└── package.json

🔐 Security Features

Token-based student verification

No direct student data exposure

QR mapped to secure backend

Proxy handling during development

Certificate preview via secure endpoint

📱 Responsive Design

Fully responsive and tested on:

✅ Android

✅ iPhone (iOS Safari)

✅ Tablet

✅ Laptop

✅ Desktop

Uses modern CSS module structure with:

Smooth animations

Skeleton loaders

Modern UI cards

Professional layout

⚙️ Installation

cd aiwork-student-ui
npm install
npm run dev


🏗 Deployment

Recommended:

Cloudflare Pages (Frontend)

Cloudflare Tunnel 

Build command:

npm run build


Output folder:

dist/

🎯 Real-World Use Case

Designed for:

Training Institutes

Universities

HR Verification Systems

EdTech Platforms

Resume Authentication

📌 Key Highlights

✔ Clean architecture
✔ Component-based styling
✔ Context API state management
✔ QR generation & download
✔ Certificate preview modal
✔ Professional animations
✔ Production-ready structure

👨‍💻 Developed By

Girish Chavidi
Frontend Developer | React | UI Systems
