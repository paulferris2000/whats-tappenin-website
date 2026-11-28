@echo off
title What's Tappenin'? - local site
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
pause
