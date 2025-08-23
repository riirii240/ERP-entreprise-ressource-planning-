@echo off
echo ========================================
echo    PUSH ERP PROJECT TO GITHUB
echo ========================================
echo.
echo This script will help you push your ERP project to GitHub
echo.
echo STEPS TO FOLLOW:
echo.
echo 1. Go to GitHub.com and create a NEW repository
echo    - Name it: erp-admin-system
echo    - Make it Public or Private (your choice)
echo    - DON'T initialize with README, .gitignore, or license
echo    - Just create an empty repository
echo.
echo 2. Copy the repository URL (HTTPS or SSH)
echo.
echo 3. Run the commands below:
echo.
echo ========================================
echo COMMANDS TO RUN:
echo ========================================
echo.
echo git remote add origin YOUR_REPOSITORY_URL
echo git branch -M main
echo git push -u origin main
echo.
echo ========================================
echo.
echo Replace YOUR_REPOSITORY_URL with your actual GitHub repo URL
echo Example: https://github.com/yourusername/erp-admin-system.git
echo.
echo Press any key to continue...
pause > nul
echo.
echo Current Git status:
git status
echo.
echo Current commits:
git log --oneline
echo.
echo Ready to push to GitHub!
echo.
pause
