@echo off
setlocal
set "DEST=%~dp0worksheets"
if not exist "%DEST%" mkdir "%DEST%"

echo.
echo === Copying worksheet PDFs into: %DEST%
echo.

echo --- Chapter 1 -^> chapter1-worksheet.pdf
copy /Y "C:\Users\tatyt\Downloads\PollutionisColonialism Worksheet1.pdf" "%DEST%\chapter1-worksheet.pdf"
if errorlevel 1 (
  echo    First name failed. Trying alternate...
  copy /Y "C:\Users\tatyt\Downloads\Pollution_is_Colonialism_Ch1_Worksheet.pdf" "%DEST%\chapter1-worksheet.pdf"
)

echo.
echo --- Chapter 2 -^> chapter2-worksheet.pdf
copy /Y "C:\Users\tatyt\Downloads\PollutionisColonialisn Worksheet2.pdf" "%DEST%\chapter2-worksheet.pdf"
if errorlevel 1 (
  echo    Colonialisn spelling failed. Trying Colonialism...
  copy /Y "C:\Users\tatyt\Downloads\PollutionisColonialism Worksheet2.pdf" "%DEST%\chapter2-worksheet.pdf"
)

echo.
echo === PDFs now in project folder:
dir /B "%DEST%\*.pdf" 2>nul
if errorlevel 1 echo    (no PDFs found - check Downloads filenames and edit this .bat)
echo.
pause
