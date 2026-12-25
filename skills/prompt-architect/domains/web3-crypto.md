# Domain Template: Web3, Blockchain, Wallet & Smart Contract

## 🔴 Mancante / Critico (Must-Have)
- **Blockchain & Ambiente**: Ethereum, L2 (Base/Arbitrum/Optimism), Solana, multi-chain? Partenza rigorosa su **Testnet** prima di Mainnet.
- **Modello di Custodia**: non-custodial (WalletConnect / MetaMask / Phantom), Account Abstraction (ERC-4337 / session keys) o custodial?
- **Smart Contract**: integrazione protocolli esistenti (Uniswap/1inch/OpenZeppelin) o contratti custom (Solidity/Foundry vs Rust/Anchor)?
- **Flussi Core**: swap, staking, NFT/minting, governance, pagamenti on-chain.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Stati Transazione Web3**: wallet disconnesso, rete errata, approvazione ERC-20, `pending`, `confirmed`, `reverted`, `dropped`, gas insufficiente.
- **Sicurezza & Rischi Mercato**: slippage configurabile, protezione MEV/front-running, oracoli prezzo affidabili, kill-switch / circuit breaker.
- **Audit & Compliance**: audit smart contract, simulazione transazione prima della firma, disclaimer finanziari/normativi (MiCA/KYC).

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Modalità Paper Trading / Simulatore Testnet** per test senza fondi reali.
- **Gasless Transactions** (Paymaster / meta-transactions) per UX Web2-like.
- **Storico P&L & Export fiscale CSV**.
