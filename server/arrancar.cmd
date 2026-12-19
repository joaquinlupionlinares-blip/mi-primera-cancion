@echo off
rem Arranca el servidor de «Mi Primera Canción» sin ventana. El registro queda en server\datos\servidor.log
start "" /b "%~dp0.venv\Scripts\pythonw.exe" "%~dp0servidor.py"
