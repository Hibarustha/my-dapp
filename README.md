Certificate Verification DApp
Project Description
This is a decentralized application (DApp) for verifying digital certificates using blockchain technology. Users can upload a certificate file (e.g., PDF or image), which is verified by computing its SHA-256 hash and checking it against a list of valid hashes stored on an Ethereum smart contract. Upon successful verification, an ERC-20 token ("CertToken") is minted to the user's MetaMask wallet. The token can then be imported into MetaMask for viewing and management, similar to other ERC-20 tokens.
The DApp promotes trust and immutability by leveraging Ethereum's blockchain for certificate validation, making it ideal for educational institutions, certifications, or any scenario requiring tamper-proof verification.
Built with Solidity for the smart contract, React for the frontend, and Ethers.js for blockchain interaction.

Features
Certificate Upload and Hash Computation: Users upload certificate files, and the app automatically computes the SHA-256 hash.
Blockchain Verification: The hash is checked against a mapping of valid certificates stored on the smart contract.
Token Minting: If verified, mints 1 ERC-20 "CertToken" to the user's wallet.
MetaMask Integration: Seamless connection to MetaMask for transactions and token import.
User-Friendly UI: Simple interface with loading indicators, error messages, and hash display.
Security: Smart contract functions are owner-restricted for adding valid certificates, ensuring only authorized hashes are accepted.
Testnet Support: Deployed on Ethereum Sepolia testnet for safe testing.
Prerequisites
Node.js (v16 or higher) and npm installed.
MetaMask Browser Extension: Installed and set up with a wallet connected to the Sepolia testnet.
Test ETH: Obtain free Sepolia ETH from a faucet (e.g., sepoliafaucet.com) to cover gas fees.
Remix IDE: For deploying the smart contract (web-based, no installation needed).
Steps to Deploy the Smart Contract
Open Remix IDE: Go to remix.ethereum.org in your browser.
open certificate.sol in remix IDE
Compile the Contract:
In the "Solidity Compiler" tab, select compiler version 0.8.0+ and click "Compile CertToken.sol".
Deploy the contarct:
Switch to the "Deploy & Run Transactions" tab.
Set "Environment" to "Injected Web3" (connects to MetaMask).
Ensure MetaMask is on Etheruem hoodi network.
Click "Deploy." Confirm the transaction in MetaMask.
Note the deployed contract address (e.g., 0x123...) from the "Deployed Contracts" section.
Steps to Run the Frontend
copy contract address and paste in app.js
Add the ABI File:
In the src folder, create CertTokenABI.json.
Paste the ABI JSON from Remix (copy from "Compilation Details" > "ABI" after compiling).
Run the App:
In the terminal, run npm start.
Open http://localhost:3000 in your browser.
Connect MetaMask and test by uploading a file.
Contract Address and Test Network
Contract Address:0xcdE8cAB44F63CD3CdfF5B0E3eC7C7548BF4FC9a5.
Test Network: Ethereum Hoodie.
Token Details: ERC-20 
Token Name: "CertToken"
Symbol: "CERT". 
Import into MetaMask using the contract address.
Screenshots
<img width="1918" height="863" alt="11" src="https://github.com/user-attachments/assets/3b2e77e8-0c48-43da-9edf-1e6a759ab964" />
<img width="1202" height="742" alt="12" src="https://github.com/user-attachments/assets/a5ad3ad1-3b5f-4f2f-ba11-d0ec1e4d40d8" />
<img width="1022" height="632" alt="13" src="https://github.com/user-attachments/assets/0d30b634-3bb2-4596-ae60-6d11005f6ac8" />
<img width="478" height="707" alt="14" src="https://github.com/user-attachments/assets/f526c96f-3a85-4a4e-a14a-29d188d539d2" />
<img width="448" height="638" alt="15" src="https://github.com/user-attachments/assets/fada54a6-c1fb-4b45-abba-0098f8ff68e3" />

