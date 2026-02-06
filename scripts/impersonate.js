const hre = require("hardhat");

async function main() {
    const vitalikAddress = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
    // 这是 Hardhat 默认生成的第一个测试账户（你）
    const myAddress = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";

    // --- 1. 劫持账户 (Impersonate Account) ---
    // 告诉本地节点：我要假装我是 Vitalik，不需要私钥！
    await hre.network.provider.request({
        method: "hardhat_impersonateAccount",
        params: [vitalikAddress],
    });

    // 获取 Vitalik 的签名器 (Signer)
    const vitalikSigner = await hre.ethers.getSigner(vitalikAddress);

    // --- 2. 打印转账前余额 ---
    const myBalanceBefore = await hre.ethers.provider.getBalance(myAddress);
    console.log(`我的初始余额: ${hre.ethers.formatEther(myBalanceBefore)} ETH`);

    // --- 3. 发起转账 ---
    console.log(">>> 正在从 Vitalik 账户转 10 ETH 给我自己...");

    const tx = await vitalikSigner.sendTransaction({
        to: myAddress,
        value: hre.ethers.parseEther("10.0"),
    });
    await tx.wait();

    // --- 4. 验证结果 ---
    const myBalanceAfter = await hre.ethers.provider.getBalance(myAddress);
    console.log(`🎉 转账后我的余额: ${hre.ethers.formatEther(myBalanceAfter)} ETH`);
    console.log("（注意：这只是本地模拟，主网上的 Vitalik 并没有真的少钱 😄）");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});