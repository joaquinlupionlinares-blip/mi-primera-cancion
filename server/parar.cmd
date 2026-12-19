@echo off
rem Para el servidor de «Mi Primera Canción» (el que escucha en el puerto 8841).
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:"127.0.0.1:8841 .*LISTENING"') do taskkill /pid %%p /f
