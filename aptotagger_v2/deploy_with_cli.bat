@echo off
echo === Aptotagger_v2 Deployment Script ===

REM Check if aptos CLI is installed
where aptos >nul 2>&1
if errorlevel 1 (
    echo Aptos CLI not found. Please install it first:
    echo curl -fsSL "https://aptos.dev/scripts/install_cli.py" | python3
    pause
    exit /b 1
)

echo 1. Creating a new account for deployment...
aptos init --assume-yes --network testnet

echo 2. Funding the account...
aptos account fund-with-faucet --account default --amount 100000000

echo 3. Publishing the module...
aptos move publish --named-addresses aptotagger_v2=default

echo 4. Initializing the TagStore resource...
aptos move run --function-id "default::aptotagger_v2::init"

echo === Deployment Complete ===
echo Your module has been deployed and initialized!
echo Update the MODULE_ADDRESS in useTaggedEvents.js to your account address:
aptos account list --account default

pause
