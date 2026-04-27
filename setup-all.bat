@echo off
REM Complete Next.js App Setup
REM This batch file creates all directories and files needed

setlocal enabledelayedexpansion

set "BASE_PATH=c:\Users\RAGHAD\projects\university\automation\automation"
set "APP_PATH=!BASE_PATH!\src\app"

echo.
echo ====================================
echo Creating Next.js App Structure...
echo ====================================
echo.

REM Create all directories
echo Creating directories...

mkdir "!APP_PATH!\workflows" 2>nul
mkdir "!APP_PATH!\api\workflows" 2>nul
mkdir "!APP_PATH!\api\workflows\save" 2>nul
mkdir "!APP_PATH!\api\workflows\[id]" 2>nul
mkdir "!APP_PATH!\api\workflows\[id]\execute" 2>nul

echo ✓ Directories created

REM Now run node setup to create the files
echo.
echo Creating files...
cd "!BASE_PATH!"
node setup-complete.js

echo.
echo ====================================
echo Setup Complete!
echo ====================================
echo.
pause
