const hre = require("hardhat");

async function main() {
    // --- 1. 获取连接 (RPC Provider) ---
    // Hardhat 自动帮我们连接到了 http://127.0.0.1:8545
    const provider = hre.ethers.provider;

    // --- 2. 获取测试账户 (Signers) ---
    // 对应节点启动时列出的 Account #0 和 Account #1
    const [sender, receiver] = await hre.ethers.getSigners();

    console.log("=== 初始状态 ===");
    console.log(`发送方地址: ${sender.address}`);
    console.log(`接收方地址: ${receiver.address}`);

    // RPC 调用: eth_getBalance
    const balanceBefore = await provider.getBalance(receiver.address);
    console.log(`接收方初始余额: ${hre.ethers.formatEther(balanceBefore)} ETH`);

    // --- 3. 发送交易 (RPC: eth_sendTransaction) ---
    console.log("\n>>> 正在发送 1.0 ETH...");

    const tx = await sender.sendTransaction({
        to: receiver.address,
        value: hre.ethers.parseEther("1.0") // 将 1.0 转为 Wei
    });

    console.log(`交易哈希 (Tx Hash): ${tx.hash}`);

    // 等待交易被打包 (本地节点通常是秒级确认)
    await tx.wait();

    // --- 4. 验证结果 ---
    console.log("\n=== 交易后状态 ===");
    const balanceAfter = await provider.getBalance(receiver.address);
    console.log(`接收方当前余额: ${hre.ethers.formatEther(balanceAfter)} ETH`);
}

// 执行主函数并处理错误
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});