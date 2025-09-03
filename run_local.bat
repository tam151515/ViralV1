@echo off
title VIRAL IMAGE FINDER v3.0 - Servidor Local
echo ========================================
echo VIRAL IMAGE FINDER - ARQV30 Enhanced v3.0
echo Iniciando Servidor Local na Porta 6000
echo ========================================
echo.

echo Verificando dependencias...
if not exist "node_modules" (
    echo ERRO: Dependencias nao encontradas!
    echo Execute install.bat primeiro
    pause
    exit /b 1
)

echo Configurando ambiente...
set PORT=6000
set HOST=localhost

echo.
echo ========================================
echo Servidor iniciando em http://localhost:6000
echo Pressione Ctrl+C para parar o servidor
echo ========================================
echo.

echo Abrindo navegador...
timeout /t 3 /nobreak >nul
start http://localhost:6000

echo Iniciando servidor de desenvolvimento...
npm run dev -- --port 6000 --host localhost

pause