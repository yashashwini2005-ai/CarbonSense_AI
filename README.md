🌍 CarbonSense AI
CarbonSense AI is a full-stack web application that calculates and analyzes carbon emissions using AI-powered insights. The system leverages Google AI (Gemini API) to provide intelligent emission estimations and sustainability recommendations based on user inputs.


This project demonstrates full-stack development skills including frontend design, backend API development, AI integration, and RESTful communication.


🚀 Features
🌱 Carbon emission calculation based on user activity data
🤖 AI-powered insights using Google Gemini API
📊 Emission analysis and sustainability suggestions
⚡ Fast and responsive UI built with React + Vite
🔗 REST API integration between frontend and backend
🔐 Secure API key management using environment variables


🏗️ Tech Stack
1)Frontend
 React (Functional Components +     Hooks)
 Vite
 CSS 
 Fetch API
2)Backend
 Node.js
 Express.js
 Google Gemini API 
 dotenv (Environment configuration)
 AI Integration
 Google AI Studio
 Gemini API for emission analysis   and recommendations
 
📂 Project Structure
CarbonSense-AI/
│
├── server/               # Backend (Node.js API)
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── src/                  # Frontend (React + Vite)
│   ├── components/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md


⚙️ How It Works
1)User enters activity data (e.g., transportation, energy usage, etc.)
2)Frontend sends data to backend via REST API.
3)Backend processes input and sends it to Gemini API.
4)Gemini analyzes emission data and returns intelligent insights.
5)Backend returns processed response to frontend.
6)Results are displayed to the user with emission calculation and sustainability suggestions.

🖥️ Run Locally
🔹 Backend Setup
1)Navigate to server folder:
 cd server
2)Install dependencies:
 npm install
3)Create a .env file inside          server/ and add:
 GEMINI_API_KEY=your_api_key_here
4)Start backend:
  node index.js
 Backend will run on:
  http://localhost:5000

🔹 Frontend Setup
Install dependencies:
  npm install
Start development server:
  npm run dev
Frontend will run on:
  http://localhost:5173


  🔐 Environment Variables
Variable Name
Description
GEMINI_API_KEY
API key from Google AI Studio

🌎 Future Enhancements
User authentication system
Historical emission tracking dashboard
Data visualization with charts
Deployment on cloud (Vercel + Render / AWS)
Real-time emission comparison analytics


👩‍💻 Author
B yashashwini 
Full Stack Developer | AI Enthusiast

 
