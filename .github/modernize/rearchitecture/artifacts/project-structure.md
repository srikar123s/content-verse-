# Project Structure

## Project type

Frontend-only decentralized application (dApp) with an embedded Ethereum smart-contract integration. It is not a monorepo and does not include an application backend; MetaMask and Pinata/IPFS provide external services.

## Top-level layout

- `project/src/`: React application source.
- `project/src/components/`: externally visible UI units and navigation controls.
- `project/src/context/`: shared blockchain/IPFS integration state and actions.
- `project/src/types/`: browser Ethereum-provider type declaration.
- `project/contracts/`: Solidity smart contract source.
- `project/public/` or static assets: no populated application asset directory found.
- `project/package.json`: Vite application scripts and dependencies.
- `project/vite.config.ts`: React/Vite build configuration.
- `project/tailwind.config.js` and `project/src/index.css`: Tailwind setup and global styles.

## Layers

1. Browser bootstrap: `project/src/main.tsx`.
2. Application shell and route gate: `project/src/App.tsx`.
3. Feature/UI components: `project/src/components/`.
4. Shared blockchain and IPFS adapter: `project/src/context/BlockchainContext.tsx`.
5. Ethereum contract model: `project/contracts/ContentOwnership.sol`.

## Functional areas

- Wallet connection and account display.
- Content registration through IPFS upload and contract registration.
- Ownership verification by IPFS/content hash.
- Owner content inventory with category filtering.
- Marketplace browsing and purchase.

## Entry points

- Browser entry: `project/src/main.tsx:1`.
- Root route: `project/src/App.tsx:26`.
- Contract entry methods: `project/contracts/ContentOwnership.sol:24`, `:40`, `:50`, `:54`, `:76`, `:118`, `:125`.
