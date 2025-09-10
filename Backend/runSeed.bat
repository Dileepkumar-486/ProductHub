@echo off
echo Installing dependencies...
npm install

echo.
echo Starting product seeding...
echo Make sure your backend server is running on http://localhost:5000
echo.
pause

node seedProductsAPI.js

echo.
echo Seeding completed!
pause
