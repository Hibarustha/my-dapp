 Project Description
The Certificate Verification DApp is a decentralized application built on the Ethereum blockchain to securely verify digital certificates using SHA-256 hashing and smart contract validation.
Users can upload any certificate, the DApp generates its hash locally, and then the smart contract stores & verifies this hash on-chain.
Each successful certificate verification rewards the user with a custom ERC-20 token, which is automatically added to their MetaMask wallet.
This ensures tamper-proof, transparent, and blockchain-backed certificate verification, suitable for academic certificates, experience letters, training proofs, and more.
 Features
Secure Certificate Verification
SHA-256 hashing done locally in the browser
No file upload to server → complete privacy
Hash stored and validated on blockchain
ERC-20 Token Reward System
Upon successful verification, smart contract mints tokens
Tokens automatically appear in MetaMask
Encourages user engagement
MetaMask Integration
Transaction approvals handled via MetaMask
Smooth Web3 interaction using Ethers.js / Web3.js
📄 Two-step Verification
Add certificate hash to blockchain
Verify certificate and receive tokens
🚀 Decentralized & Transparent
Immutable storage
Publicly verifiable hash
No central authority required
🛠️ Steps to Deploy the Smart Contract
1️⃣ Install Dependencies
npm install
Steps to Deploy the Smart Contract (Remix IDE)
Visit: https://remix.ethereum.org/
open certificate.sol in Remix IDE
Compile the Contract
Go to Solidity Compiler
Select appropriate compiler version
Click Compile
Connect MetaMask
Switch MetaMask to your ethereum hoodie network
Deploy Contract
Go to Deploy & Run panel
Environment → Injected Provider (MetaMask)
Select your Certificate contract
Click Deploy
Confirm in MetaMask
Copy Deployed Contract Address
After deployment, Remix will show the contract address.
Copy it and paste it into certificat frontend configuration.
