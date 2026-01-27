// Blockchain & Web3 - Complete Resource Collection

export const blockchainResources = [
  {
    id: 'blockchain-note-1',
    title: '⛓️ Blockchain Fundamentals',
    content: `# Blockchain Introduction

## What is Blockchain? 🎯
Distributed ledger technology that records transactions across many computers!

## Key Concepts 💡
- **Block**: Container of transactions
- **Chain**: Blocks linked together
- **Decentralized**: No single authority
- **Immutable**: Cannot be changed
- **Transparent**: All transactions visible

## Blockchain Components 🔧
1. Transactions
2. Blocks
3. Nodes
4. Consensus mechanism
5. Cryptographic hashing

## Use Cases 🚀
- Cryptocurrency (Bitcoin, Ethereum)
- Smart Contracts
- Supply Chain
- Digital Identity
- NFTs`,
    type: 'notes',
    topic: 'Blockchain',
    status: 'approved',
    upvotes: 856,
    downvotes: 20,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['blockchain', 'web3', 'crypto']
  },

  {
    id: 'blockchain-lab-1',
    title: '🧪 Create Smart Contract',
    content: `# Simple Smart Contract with Solidity

## Smart Contract Code
\`\`\`solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 private value;
    
    event ValueChanged(uint256 newValue);
    
    function setValue(uint256 _value) public {
        value = _value;
        emit ValueChanged(_value);
    }
    
    function getValue() public view returns (uint256) {
        return value;
    }
}
\`\`\`

## Deploy with Hardhat
\`\`\`javascript
const { ethers } = require("hardhat");

async function main() {
  const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
  const contract = await SimpleStorage.deploy();
  await contract.deployed();
  console.log("Contract deployed to:", contract.address);
}

main();
\`\`\``,
    type: 'labs',
    topic: 'Blockchain',
    status: 'approved',
    upvotes: 723,
    downvotes: 18,
    created_at: '2024-01-19',
    difficulty: 'intermediate',
    readTime: '25 min',
    tags: ['solidity', 'smart-contracts', 'ethereum']
  },

  {
    id: 'blockchain-quiz-1',
    title: '🎯 Blockchain Quiz',
    content: `Test your blockchain knowledge!

**Q1: What is a blockchain?**
a) Database
b) Distributed ledger ✓
c) Cloud storage
d) Programming language

**Q2: What is mining?**
a) Data extraction
b) Validating transactions and creating blocks ✓
c) Coding
d) Trading

**Q3: What is a smart contract?**
a) Legal document
b) Self-executing code on blockchain ✓
c) Trading bot
d) Wallet

**Q4: What is Ethereum?**
a) Cryptocurrency only
b) Blockchain platform for smart contracts ✓
c) Mining hardware
d) Wallet app

**Q5: What is an NFT?**
a) New File Type
b) Non-Fungible Token ✓
c) Network File Transfer
d) Node Function Test

**Score: 5/5 = Blockchain Expert! ⛓️**`,
    type: 'quizzes',
    topic: 'Blockchain',
    status: 'approved',
    upvotes: 645,
    downvotes: 15,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '5 min',
    tags: ['quiz', 'blockchain', 'concepts']
  }
];
