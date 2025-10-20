# React + Vite
job_portal-ui/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── api/
│   │   └── client.js          # axios config for backend
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── JobCard.jsx
│   │   ├── JobList.jsx
│   │   ├── JobForm.jsx
│   │   ├── LoginForm.jsx
│   │   └── SignupForm.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Jobs.jsx
│   │   ├── Applications.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── components.css
│   └── context/
│       └── AuthContext.jsx    # manage JWT & user session


npm install @mui/material @emotion/react @emotion/styled @mui/icons-material



how to run:

# Install React Router and Material UI
npm install react-router-dom @mui/material @mui/icons-material @emotion/react @emotion/styled

# Optional: Axios for API calls
npm install axios
# For live reload and dev tools (already comes with Vite)
npm install --save-dev vite
# For live reload and dev tools (already comes with Vite)
npm install --save-dev vite



try first 
----------------------------
# Install dependencies
npm install

# Start dev server
npm run dev
