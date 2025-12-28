A responsive, Netflix-inspired login system built with React (Vite) and Node.js  (Express).
This project replicates the login experience of Netflix, integrating frontend validation, backend authentication, and full-stack API communication.

🚀 Live Demo
Frontend (Vercel): https://netflix-2gys.vercel.app/




📌 Features
🔐 Authentication
Email + Password login

Frontend validation (empty fields, error messages)

Backend mock credential check (no database)

Redirect to protected Dashboard on success

🎨 UI/UX
Netflix-style login screen

Responsive layout

Tailwind CSS styling

Clean error handling

🧱 Tech Stack
Layer	Tools
Frontend	React, Vite, Axios, Tailwind CSS
Backend	Node.js, Express, bcryptjs, JWT
Deployment	Vercel (frontend), Render (backend)
📂 Project Structure
Code
Netflix/
├── backend/
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── api/
    │   └── assets/
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
⚙️ Setup Instructions
🖥 Backend (Render)
bash
cd backend
npm install
Create .env:

env
JWT_SECRET=your_secret_key
PORT=5000
TMDB_API_KEY=your_tmdb_api_key
Start server:

bash
npm start
🌐 Frontend (Vercel)
bash
cd frontend
npm install
npm run dev
Update src/api/api.js:

js
baseURL: "https://your-backend-url.onrender.com/api"
🚀 Deployment Guide
Backend → Render
Push backend/ to GitHub

Create new Web Service on Render

Set:

Build command: npm install

Start command: npm start

Root directory: backend

Add environment variables

Deploy

Frontend → Vercel
Push frontend/ to GitHub

Import project on Vercel

Set:

Root directory: frontend

Build command: npm run build

Output directory: dist

Deploy



📚 Reference UI Inspiration
Netflix Login



👩‍💻 Author
Nivetha Suresh  
Full‑Stack Developer | Ireland
Passionate about clean UI, resilient backend logic, and full-stack integration.

🏁 Outcome
✅ A fully functional login flow with frontend validation, backend integration, and protected routing — deployed and accessible online.