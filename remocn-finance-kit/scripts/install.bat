@echo off
setlocal
node "%~dp0install.mjs" %*
if errorlevel 1 pause
exit /b %errorlevel%
