"use client";

import React, { useState } from "react";

// PASTE YOUR DEPLOYED CONTRACT ADDRESS HERE
const CONTRACT_ADDRESS = "0xE4e0Ae3866263dacB2bc9f04Da74EC0798a146C5";

// Minimal ABI for our contract
const CONTRACT_ABI = [
  { "inputs": [{ "internalType": "string", "name": "_description", "type": "string" }], "name": "createPromise", "outputs": [], "stateMutability": "payable", "type": "function" },
  { "inputs": [{ "internalType": "uint256", "name": "_id", "type": "uint256" }], "name": "completePromise", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
  { "inputs": [], "name": "getPromiseCount", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" },
  { "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "name": "promises", "outputs": [{ "internalType": "uint256", "name": "id", "type": "uint256" }, { "internalType": "address", "name": "owner", "type": "address" }, { "internalType": "string", "name": "description", "type": "string" }, { "internalType": "uint256", "name": "amount", "type": "uint256" }, { "internalType": "bool", "name": "isCompleted", "type": "bool" }, { "internalType": "uint256", "name": "timestamp", "type": "uint256" }], "stateMutability": "view", "type": "function" }
];

export default function Home() {
  const [description, setDescription] = useState("Ship code today");
  const [promiseIdToComplete, setPromiseIdToComplete] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center p-4 font-mono">
      <h1 className="text-4xl font-bold mb-8 text-green-700">PromiseVault 🤝</h1>
      
      {!isConnected ? (
        <button onClick={() => setIsConnected(true)} className="bg-black text-white px-6 py-3 rounded-lg text-xl hover:scale-105 transition">
          Connect Wallet
        </button>
      ) : (
        <div className="space-y-8 w-full max-w-md">
          
          {/* Card 1: Create Promise */}
          <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-black">
            <h2 className="text-2xl font-bold mb-4">1. Lock a Promise</h2>
            <p className="text-sm text-gray-500 mb-4">Stakes 0.1 CELO. Creates a verified transaction.</p>
            <input 
              type="text" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border-2 border-gray-300 p-2 rounded mb-4"
              placeholder="I will..."
            />
            <button 
              onClick={() => {
                setCount(count + 1);
                alert('Promise created! (Demo mode - contract integration needed)');
              }} 
              className="w-full bg-green-500 text-white font-bold py-3 rounded hover:bg-green-600 transition"
            >
              🔒 Lock 0.1 CELO
            </button>
          </div>

          {/* Card 2: Redeem Promise */}
          <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-black">
            <h2 className="text-2xl font-bold mb-4">2. Redeem Promise</h2>
            <p className="text-sm text-gray-500 mb-4">Get your CELO back. Increases contract usage.</p>
            <div className="flex gap-2">
              <input 
                type="number" 
                placeholder="ID (e.g. 0)"
                onChange={(e) => setPromiseIdToComplete(e.target.value)}
                className="w-1/3 border-2 border-gray-300 p-2 rounded"
              />
              <button 
                onClick={() => {
                  if (promiseIdToComplete) {
                    alert(`Promise ${promiseIdToComplete} completed! (Demo mode - contract integration needed)`);
                  }
                }} 
                className="flex-1 bg-blue-500 text-white font-bold py-3 rounded hover:bg-blue-600 transition"
              >
                🔓 Unlock CELO
              </button>
            </div>
          </div>

          <div className="text-center text-gray-600">
            Total Promises Created: {count}
          </div>
        </div>
      )}
    </div>
  );
}
