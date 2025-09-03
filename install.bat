@echo off
echo ========================================
echo VIRAL IMAGE FINDER - ARQV30 Enhanced v3.0
echo Instalacao Completa
echo ========================================
echo.

echo [1/6] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Node.js nao encontrado!
    echo Por favor, instale Node.js 18+ de https://nodejs.org/
    pause
    exit /b 1
)

echo [2/6] Verificando Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Python nao encontrado!
    echo Por favor, instale Python 3.8+ de https://python.org/
    pause
    exit /b 1
)

echo [3/6] Instalando dependencias Node.js...
call npm install
if errorlevel 1 (
    echo ERRO: Falha ao instalar dependencias Node.js
    pause
    exit /b 1
)

echo [4/6] Instalando dependencias Python...
pip install requests beautifulsoup4 python-dotenv playwright aiohttp
if errorlevel 1 (
    echo AVISO: Algumas dependencias Python podem ter falhado
    echo Continue com a instalacao...
)

echo [5/6] Instalando navegadores Playwright...
python -m playwright install chromium
if errorlevel 1 (
    echo AVISO: Instalacao do Playwright pode ter falhado
    echo A aplicacao ainda funcionara com dados simulados
)

echo [6/6] Criando diretorios necessarios...
if not exist "viral_images_data" mkdir viral_images_data
if not exist "downloaded_images" mkdir downloaded_images
if not exist "screenshots" mkdir screenshots
if not exist "analyses_data" mkdir analyses_data

echo.
echo ========================================
echo INSTALACAO CONCLUIDA COM SUCESSO!
echo ========================================
echo.
echo Para executar a aplicacao:
echo 1. Execute: run_local.bat
echo 2. Acesse: http://localhost:6000
echo.
echo Configure suas chaves de API no arquivo .env
echo para funcionalidade completa.
echo.
pause