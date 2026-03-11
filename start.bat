@echo off
echo 🚀 Starting Real-Time AI Search Chatbot...

REM Start backend server
echo 🔧 Starting backend server...
start "Backend Server" cmd /k "cd backend && npm run dev"

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Start frontend server
echo 🎨 Starting frontend server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo ✅ Servers started!
echo 📡 Backend: http://localhost:5000
echo 🌐 Frontend: http://localhost:5173
echo.
echo Both servers are running in separate windows.
echo Close the command windows to stop the servers.
pause