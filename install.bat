@echo off
echo 🚀 Setting up Real-Time AI Search Chatbot...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js (v16 or higher) first.
    pause
    exit /b 1
)

echo ✅ Node.js detected

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating backend .env file...
    copy .env.example .env
    echo ⚠️  Please edit backend\.env with your API keys:
    echo    - LLAMA_API_KEY (Groq API key)
    echo    - SEARCH_API_KEY (SerpAPI key)
)

cd ..

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)

cd ..

echo ✅ Installation complete!
echo.
echo 🔧 Next steps:
echo 1. Get your API keys:
echo    - Groq API: https://console.groq.com/
echo    - SerpAPI: https://serpapi.com/
echo.
echo 2. Edit backend\.env with your API keys
echo.
echo 3. Start the application:
echo    Backend:  cd backend ^&^& npm run dev
echo    Frontend: cd frontend ^&^& npm run dev
echo.
echo 4. Open http://localhost:5173 in your browser
echo.
echo 🎉 Happy chatting!
pause