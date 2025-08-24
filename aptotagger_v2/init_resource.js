const { AptosClient, AptosAccount, FaucetClient } = require("aptos");
const fs = require("fs");
const path = require("path");

// Configuration
const NODE_URL = "https://fullnode.testnet.aptoslabs.com";
const FAUCET_URL = "https://faucet.testnet.aptoslabs.com";
const MODULE_ADDRESS = "0xf7737e031cd8fa328531efbf4409b6bc3b8edde04c4d63cd29067ce2587fd3c1";

async function initializeTagStore() {
  try {
    const client = new AptosClient(NODE_URL);
    const faucetClient = new FaucetClient(NODE_URL, FAUCET_URL);

    // Create a new account for initialization
    const account = new AptosAccount();
    console.log("New account created:", account.address().toString());

    // Fund the account
    await faucetClient.fundAccount(account.address(), 100_000_000);
    console.log("Account funded");

    // Initialize the TagStore resource
    const payload = {
      type: "entry_function_payload",
      function: `${MODULE_ADDRESS}::aptotagger_v2::init`,
      type_arguments: [],
      arguments: []
    };

    const txn = await client.generateTransaction(account.address(), payload);
    const signedTxn = await client.signTransaction(account, txn);
    const transaction = await client.submitTransaction(signedTxn);
    await client.waitForTransaction(transaction.hash);

    console.log("TagStore resource initialized successfully!");
    console.log("Transaction hash:", transaction.hash);
    console.log("View transaction: https://explorer.aptoslabs.com/txn/" + transaction.hash + "?network=testnet");

  } catch (error) {
    console.error("Error initializing TagStore:", error);
  }
}

// Run the initialization
initializeTagStore();
