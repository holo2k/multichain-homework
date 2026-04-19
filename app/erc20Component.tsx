"use client";
import { useState } from "react";
import { getContract, Address, formatUnits } from "viem";
import { erc20Abi } from "./abi";
import { ConnectPublicClient } from "./client";

export default function ERC20Component() {
    const [tokenAddress, setTokenAddress] = useState("0xfff9976782d46cc05630d1f6ebab18b2324d6b14"); // WETH Sepolia
    const [userAddress, setUserAddress] = useState("");
    const [result, setResult] = useState("");

    const publicClient = ConnectPublicClient();

    async function checkBalance() {
        try {
            const contract = getContract({
                address: tokenAddress as Address,
                abi: erc20Abi,
                client: publicClient,
            });

            // Вызов функций контракта [cite: 214, 217]
            const symbol = await contract.read.symbol();
            const balance = await contract.read.balanceOf([userAddress as Address]);
            const totalSupply = await contract.read.totalSupply();

            setResult(
                `Токен: ${symbol}\n` +
                `Баланс пользователя: ${formatUnits(balance, 18)} ${symbol}\n` +
                `Общее предложение: ${formatUnits(totalSupply, 18)}`
            );
        } catch (error) {
            alert(`Ошибка: ${error}`);
        }
    }

    return (
        <div className="card">
            <h2 className="font-bold mb-4">Проверка ERC-20 Баланса</h2>
            <label>Контракт токена:
                <input
                    placeholder="0x..."
                    value={tokenAddress}
                    onChange={(e) => setTokenAddress(e.target.value)}
                />
            </label>
            <label>Адрес кошелька:
                <input
                    placeholder="0x..."
                    value={userAddress}
                    onChange={(e) => setUserAddress(e.target.value)}
                />
            </label>
            <button className="px-8 py-2 bg-blue-500 text-white rounded-md" onClick={checkBalance}>
                Узнать баланс
            </button>
            {result && <pre className="mt-4 p-2 bg-gray-100 rounded text-sm whitespace-pre-wrap">{result}</pre>}
        </div>
    );
}