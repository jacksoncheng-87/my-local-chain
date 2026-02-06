const hre = require("hardhat");

async function main() {
    // 这是一个主网真实存在的地址 (Vitalik 的钱包)
    const vitalikAddress = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";

    // RPC 调用: eth_getBalance
    // 因为我们 Fork 了主网，所以能查到他在主网的真实余额！
    const balance = await hre.ethers.provider.getBalance(vitalikAddress);

    console.log(`Vitalik 在本地分叉网络中的余额: ${hre.ethers.formatEther(balance)} ETH`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});