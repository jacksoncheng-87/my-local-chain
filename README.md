# Hardhat Local Node & Mainnet Forking Simulation ⛓️

这是一个基于 **Hardhat** 搭建的本地区块链开发环境示例。本项目演示了如何搭建本地 RPC 节点、编写脚本进行链上交互，并利用 **Mainnet Forking（主网分叉）** 技术在本地模拟真实的以太坊主网环境。

> 对应 Web3 实习任务：基础设施搭建与 RPC 交互实战。

## 🌟 项目亮点

* **本地节点搭建**：使用 Hardhat Network 启动私有链，通过 JSON-RPC 接口进行交互。
* **脚本交互实战**：使用 `ethers.js` 编写脚本，实现账户余额查询、转账等基础操作。
* **主网分叉 (Mainnet Forking)**：集成 **Alchemy** API，将以太坊主网状态“克隆”到本地，实现“上帝视角”的数据查询。
* **账户伪装 (Impersonation)**：在本地分叉环境中劫持任意主网账户（如 Vitalik 的钱包）进行模拟交易测试。

## 🛠️ 技术栈

* **Runtime**: Node.js
* **Framework**: Hardhat
* **Library**: Ethers.js v6
* **RPC Provider**: Alchemy

## 📂 目录结构

```text
my-local-chain/
├── contracts/          # 智能合约源文件 (Lock.sol)
├── scripts/            # 交互脚本
│   ├── interact.js     # 基础 RPC 交互 (查询/转账)
│   ├── query_vitalik.js# 主网分叉数据查询
│   └── impersonate.js  # 账户伪装与模拟转账
├── hardhat.config.js   # Hardhat 配置文件 (含 Forking 配置)
└── package.json
🚀 快速开始
1. 安装依赖
Bash
npm install
2. 配置环境变量
本项目依赖 Alchemy 节点进行主网分叉。请在 hardhat.config.js 中配置你的 API URL：

JavaScript
// hardhat.config.js
networks: {
  hardhat: {
    forking: {
      url: "[https://eth-mainnet.g.alchemy.com/v2/YOUR_ALCHEMY_API_KEY](https://eth-mainnet.g.alchemy.com/v2/YOUR_ALCHEMY_API_KEY)",
    }
  }
}
注意：请确保 solidity 版本（如 0.8.28）与 contracts/ 目录下的合约版本声明一致。

💻 运行演示
场景 A：基础本地交互
启动本地节点并运行交互脚本，模拟普通转账流程。

启动节点（保持此终端窗口开启）：

Bash
npx hardhat node
运行脚本（在新的终端窗口）：

Bash
npx hardhat run scripts/interact.js --network localhost
预期输出：显示测试账户间的 ETH 转账及余额变化。

场景 B：主网分叉与数据查询
在不消耗真实 Gas 的情况下，读取以太坊主网的实时数据。

Bash
npx hardhat run scripts/query_vitalik.js
预期输出：打印出 Vitalik Buterin (0xd8dA...) 在主网上的真实 ETH 余额。

场景 C：账户伪装 (高级)
利用 Hardhat 的 impersonateAccount 功能，在本地模拟操作 Vitalik 的账户进行转账。

Bash
npx hardhat run scripts/impersonate.js
预期输出：成功从 Vitalik 的账户向测试账户转账 10 ETH（仅限本地模拟环境）。

📝 学习笔记
RPC (Remote Procedure Call)：是客户端（脚本）与区块链节点通信的桥梁。本项目通过 eth_getBalance 和 eth_sendTransaction 等标准方法与节点交互。

Forking 的意义：允许开发者在不需要部署到主网的情况下，基于真实的 DeFi 协议状态（如 Uniswap, Aave）进行集成测试，极大降低了开发成本和风险。