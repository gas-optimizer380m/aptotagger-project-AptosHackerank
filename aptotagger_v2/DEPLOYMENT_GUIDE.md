# Aptotagger_v2 Deployment Guide

## Problem Summary
Your website is failing to load because the `TagStore` resource doesn't exist at the specified address. The error "Resource not found" occurs because:

1. The Move module hasn't been deployed to the blockchain
2. The `init` function hasn't been called to create the `TagStore` resource

## Solution Steps

### Option 1: Using Aptos CLI (Recommended)

1. **Install Aptos CLI** (if not already installed):
   ```bash
   curl -fsSL "https://aptos.dev/scripts/install_cli.py" | python3
   ```

2. **Run the deployment script**:
   ```bash
   cd aptotagger_v2
   deploy_with_cli.bat
   ```

3. **Update the frontend address**:
   After deployment, update the `MODULE_ADDRESS` in `aptotagger-ui/src/hooks/useTaggedEvents.js` with your new account address.

### Option 2: Manual Deployment

1. **Create a new account**:
   ```bash
   aptos init --network testnet
   ```

2. **Fund the account**:
   ```bash
   aptos account fund-with-faucet --account default --amount 100000000
   ```

3. **Publish the module**:
   ```bash
   aptos move publish --named-addresses aptotagger_v2=default
   ```

4. **Initialize the resource**:
   ```bash
   aptos move run --function-id "default::aptotagger_v2::init"
   ```

5. **Update the frontend**:
   Replace the address in `useTaggedEvents.js` with your account address.

## Current Configuration Issues

### Network Mismatch
- `WalletInfo.jsx` uses mainnet: `https://fullnode.mainnet.aptoslabs.com`
- `useTaggedEvents.js` uses testnet: `https://fullnode.testnet.aptoslabs.com`

**Fix**: Standardize on testnet for development.

### Address Issues
The current address `0xbfc7b9300cec1aa5f50e942b0ff071a548bed6038e9a07168ba403e32c9c6810` doesn't have the `TagStore` resource deployed.

## Testing After Deployment

1. **Start the frontend**:
   ```bash
   cd aptotagger-ui
   npm run dev
   ```

2. **Verify functionality**:
   - Connect wallet
   - Check if events load without errors
   - Test transaction logging functionality

## Troubleshooting

### Common Issues:
1. **Resource not found**: Ensure `init` function was called
2. **Network errors**: Check network configuration consistency
3. **React errors**: Verify proper error handling in components

### If deployment fails:
- Check Aptos CLI version: `aptos --version`
- Ensure testnet faucet is working
- Verify account has sufficient funds

## Next Steps
After successful deployment, your website should load without the "Resource not found" errors. The frontend components will be able to fetch events from the deployed `TagStore` resource.
