@echo off
echo Clearing Windows Icon Cache...
echo.

taskkill /f /im explorer.exe

cd /d %userprofile%\AppData\Local\Microsoft\Windows\Explorer

attrib -h IconCache.db
del IconCache.db

attrib -h iconcache_*.db
del iconcache_*.db

echo.
echo Icon cache cleared!
echo Restarting Explorer...
echo.

start explorer.exe

echo Done! Please rebuild and reinstall your app.
pause
