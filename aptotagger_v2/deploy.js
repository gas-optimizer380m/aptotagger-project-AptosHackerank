const { AptosClient, AptosAccount, FaucetClient, BCS, TxnBuilderTypes } = require("aptos");
const fs = require("fs");
const path = require("path");

// Configuration
const NODE_URL = "https://fullnode.testnet.aptoslabs.com";
const FAUCET_URL = "https://faucet.testnet.aptoslabs.com";

async function deployModule() {
  try {
    // Initialize clients
    const client = new AptosClient(NODE_URL);
    const faucetClient = new FaucetClient(NODE_URL, FAUCET_URL);
    
    // Create a new account for deployment (or use an existing one)
    const deployer = new AptosAccount();
    console.log("Deployer address:", deployer.address().toString());
    
    // Fund the account
    await faucetClient.fundAccount(deployer.address(), 100_000_000);
    console.log("Account funded");
    
    // Read the compiled module
    const modulePath = path.join(__dirname, "build", "aptotagger_v2", "bytecode_modules", "aptotagger_v2.mv");
    const moduleHex = fs.readFileSync(modulePath).toString("hex");
    
    // Create the transaction payload
    const payload = {
      type: "module_bundle_payload",
      modules: [
        {
          bytecode: `0x${moduleHex}`
        }
      ]
    };
    
    // Submit the transaction
    const txnHash = await client.generateSignSubmitTransaction(deployer, payload);
    console.log("Transaction submitted:", txnHash);
    
    // Wait for transaction confirmation
    await client.waitForTransaction(txnHash);
    console.log("Transaction confirmed");
    
    // Now call the init function
    const initPayload = {
      type: "entry_function_payload",
      function: `${deployer.address()}::aptotagger_v2::init`,
      type_arguments: [],
      arguments: []
    };
    
    const initTxnHash = await client.generateSignSubmitTransaction(deployer, initPayload);
    console.log("Init transaction submitted:", initTxnHash);
    
    await client.waitForTransaction(initTxnHash);
    console.log("Init transaction confirmed");
    console.log("Module deployed and initialized successfully!");
    console.log("Update the MODULE_ADDRESS in useTaggedEvents.js to:", deployer.address().toString());
    
  } catch (error) {
    console.error("Deployment failed:", error);
  }
}

deployModule();
