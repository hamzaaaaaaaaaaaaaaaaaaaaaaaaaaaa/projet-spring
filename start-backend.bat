@echo off
echo ========================================
echo  EcoCenter - Spring Boot Backend
echo ========================================
cd /d "%~dp0\backend"
set JAVA_HOME=C:\Program Files\Microsoft\jdk-21.0.11.10-hotspot
set PATH=%JAVA_HOME%\bin;C:\tools\apache-maven-3.9.6\bin;%PATH%
echo Demarrage du backend sur http://localhost:8000 ...
call mvn spring-boot:run
pause
