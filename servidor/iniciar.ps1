# Arranca PocketBase en local sirviendo también la web (carpeta ../web).
# Web:          http://127.0.0.1:8090/
# Panel admin:  http://127.0.0.1:8090/_/
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$puerto = if ($env:PORT) { $env:PORT } else { "8090" }
.\bin\pocketbase.exe serve --http=127.0.0.1:$puerto --dir=.\pb_data --migrationsDir=.\pb_migrations --hooksDir=.\pb_hooks --publicDir=..\web
