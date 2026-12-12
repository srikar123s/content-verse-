# ContentVerse

ContentVerse is a decentralized digital content ownership platform built with React, TypeScript, Vite, Ethereum, and IPFS. It provides a browser-based interface for connecting a MetaMask wallet, uploading content through Pinata, recording ownership on-chain, verifying registered content, and buying or selling digital assets.

**Project type:** Blockchain DApp | React | TypeScript | Solidity | IPFS

**Live demo:** [https://content-verse-orcin.vercel.app/](https://content-verse-orcin.vercel.app/)

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.15-646CFF?logo=vite&logoColor=white)
![Solidity](https://img.shields.io/badge/Solidity-0.8.x-363636?logo=solidity&logoColor=white)
![License](https://img.shields.io/badge/License-Not%20specified-lightgrey)

## Table of Contents

- [1. Overview](#1-overview)
- [2. Problem Statement](#2-problem-statement)
- [3. Objectives](#3-objectives)
- [4. Key Features](#4-key-features)
- [5. Screenshots & Demo](#5-screenshots--demo)
- [6. System Architecture](#6-system-architecture)
- [7. Technology Stack](#7-technology-stack)
- [8. Project Structure](#8-project-structure)
- [9. Installation & Setup](#9-installation--setup)
- [10. Environment Configuration](#10-environment-configuration)
- [11. Running the Application](#11-running-the-application)
- [12. API and Contract Documentation](#12-api-and-contract-documentation)
- [13. Dataset & Data Sources](#13-dataset--data-sources)
- [14. Methodology & Implementation](#14-methodology--implementation)
- [15. Results & Evaluation](#15-results--evaluation)
- [16. Limitations](#16-limitations)
- [17. Future Scope](#17-future-scope)
- [18. Contributing](#18-contributing)
- [19. License](#19-license)
- [20. Authors & Acknowledgements](#20-authors--acknowledgements)

## 1. Overview

ContentVerse connects a user-facing web application with an Ethereum smart contract. Files are uploaded to IPFS through Pinata, while ownership and marketplace metadata are stored in the `ContentOwnership` Solidity contract.

The application supports:

- Wallet connection and account switching through MetaMask
- File upload and IPFS storage
- On-chain content registration
- Optional ETH pricing
- Ownership verification by content hash
- Owner-specific content listing
- Category filtering
- Marketplace browsing and purchase
- In-browser previews for supported file types

The project is primarily intended for learning and demonstrating decentralized content ownership. It also provides a practical example of combining React, Ethers.js, an injected Ethereum provider, Pinata, IPFS, and Solidity.

## 2. Problem Statement

Digital content can be copied easily, while ownership records maintained by individual platforms may be difficult to verify independently.

ContentVerse addresses this problem by:

- Recording content ownership in a smart contract
- Using an IPFS content hash as the content identifier
- Keeping the current owner and sale price on-chain
- Allowing users to verify ownership from a browser
- Recording purchases and ownership transfers through contract state changes

The platform demonstrates a simple content-ownership workflow, but it is not a complete production rights-management system.

## 3. Objectives

The main objectives are:

- Build a working React dApp for blockchain content ownership
- Integrate MetaMask as the wallet and signing provider
- Upload files to IPFS through Pinata
- Register content metadata in Solidity
- Support optional content sale prices
- Provide ownership verification by IPFS hash
- Display content owned by the connected account
- Allow connected users to browse and purchase listed content
- Preserve the contract and UI behavior needed for a complete ownership workflow

## 4. Key Features

### Wallet and account management

- Detect MetaMask in the browser
- Request account access
- Create an Ethers signer and contract instance
- Display a shortened account address
- Copy the full account address
- Update the UI when the active MetaMask account changes

### Content registration

- Select image, music, video, or generic files
- Enforce category-specific MIME types
- Reject files larger than 100 MB
- Require a title and category
- Upload files to Pinata/IPFS
- Register the returned IPFS hash on-chain
- Optionally mark content for sale at an ETH price

### Ownership verification

- Accept an IPFS content hash
- Read content metadata from the smart contract
- Detect unregistered content
- Display owner, title, description, category, timestamp, and price
- Preview supported IPFS-hosted files

### Owned content

- Retrieve content hashes for the connected owner
- Read metadata and MIME type for each item
- Filter content by category
- Display IPFS links and copy content hashes

### Marketplace

- Retrieve content currently marked for sale
- Filter available content by category
- Prevent users from buying their own content
- Convert ETH display prices to Wei
- Submit and wait for the purchase transaction
- Update ownership and remove the content from sale

## 5. Screenshots & Demo

The application runs as an interactive browser application.

### Main workflow

1. Start the Vite development server.
2. Open the application in a browser.
3. Connect MetaMask.
4. Choose **Register Content** or **Buy Content**.
5. Upload, verify, browse, or purchase content.
6. Confirm blockchain transactions through MetaMask.

### Expected interface areas

- **Wallet screen:** MetaMask connection prompt and feature introduction
- **Header:** ContentVerse title, account address, copy control, and wallet button
- **Registration tab:** Category, title, description, file dropzone, and sale price
- **Verification tab:** IPFS hash input and ownership information
- **My Content tab:** Owned-content cards and category filters
- **Marketplace tab:** Available-content cards and purchase controls

**Live demo:** [https://content-verse-orcin.vercel.app/](https://content-verse-orcin.vercel.app/)

The screenshots below show the wallet connection, content verification, and registered-content screens.

### Wallet connection

![ContentVerse wallet connection screen](<Screenshot 2026-12-12 132140.png>)

### Content verification

![ContentVerse content verification screen](<Screenshot 2026-12-12 150654.png>)

### My registered content

![ContentVerse registered content screen](<Screenshot 2026-12-12 150628.png>)

## 6. System Architecture

The application is a browser-only dApp with no custom application backend.

```text
User browser
    |
    |-- MetaMask injected provider
    v
React application
    |
    +-- UploadForm / VerifyContent / ContentList / BuyContent
    |
    +-- BlockchainContext
            |
            +-- Pinata HTTP API
            |     |
            |     v
            |   IPFS content storage
            |
            +-- Ethers.js
                  |
                  v
             ContentOwnership contract
                  |
                  v
             EVM blockchain
```

### Main components

| Component | Responsibility |
|---|---|
| `main.tsx` | Creates the React root and mounts the application |
| `App.tsx` | Provides the route shell and wallet connection gate |
| `Header.tsx` | Displays the account and wallet controls |
| `ConnectWallet.tsx` | Explains features and starts wallet connection |
| `BlockchainContext.tsx` | Holds account state and blockchain/IPFS actions |
| `UploadForm.tsx` | Validates and submits uploaded content |
| `VerifyContent.tsx` | Reads and presents ownership information |
| `ContentList.tsx` | Displays content owned by the connected account |
| `BuyContent.tsx` | Displays marketplace content and submits purchases |
| `ContentOwnership.sol` | Stores content records, ownership, sale prices, and transfers |

## 7. Technology Stack

| Technology | Use |
|---|---|
| React 18.3.1 | UI components and state |
| React DOM 18.3.1 | Browser rendering |
| React Router DOM 7.4.0 | Application routing |
| TypeScript 5.5.3 | Type-safe application source |
| Vite 5.4.15 build / 5.4.2 declared | Development and production bundling |
| Tailwind CSS 3.4.1 | Utility-first styling |
| Ethers.js 6.13.5 | MetaMask provider and smart-contract calls |
| Web3 4.16.0 | Present in an unused alternate integration module |
| Axios 1.8.4 | Pinata HTTP upload |
| Pinata/IPFS | Decentralized file storage |
| MetaMask | Ethereum account and transaction provider |
| Solidity `^0.8.0` | Smart contract implementation |
| react-dropzone 14.2.3 | Drag-and-drop file selection |
| react-toastify 10.0.4 | User notifications |
| lucide-react 0.344.0 | Interface icons |
| ESLint 9.9.1 | Static source checks |

## 8. Project Structure

```text
.
├── .github/
│   └── modernize/rearchitecture/artifacts/
├── README.md
└── project/
    ├── contracts/
    │   └── ContentOwnership.sol
    ├── src/
    │   ├── components/
    │   │   ├── BuyContent.tsx
    │   │   ├── ConnectWallet.tsx
    │   │   ├── ContentList.tsx
    │   │   ├── Header.tsx
    │   │   ├── UploadForm.tsx
    │   │   ├── VerifyContent.tsx
    │   │   └── home.tsx
    │   ├── context/
    │   │   ├── BlockchainContext.tsx
    │   │   └── web3.tsx
    │   ├── types/
    │   │   └── ethereum.d.ts
    │   ├── App.tsx
    │   ├── index.css
    │   ├── main.tsx
    │   └── vite-env.d.ts
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── tsconfig.app.json
```

### Important files

- `project/src/App.tsx`: Root route and wallet-based rendering
- `project/src/context/BlockchainContext.tsx`: Main blockchain, wallet, Pinata, and IPFS integration
- `project/src/context/web3.tsx`: Alternate Web3 implementation not imported by the active React entry flow
- `project/contracts/ContentOwnership.sol`: Ownership and marketplace contract
- `project/package.json`: Application scripts and dependencies
- `project/vite.config.ts`: Vite React configuration
- `project/tsconfig.app.json`: Strict ES2020 TypeScript settings

## 9. Installation & Setup

### Prerequisites

- Node.js and npm
- MetaMask browser extension
- Access to an EVM-compatible network
- A deployed `ContentOwnership` contract
- Pinata account credentials

### Windows PowerShell

```powershell
cd project
npm install
```

### macOS/Linux

```bash
cd project
npm install
```

The repository also contains a top-level `package.json`, but the actual React application is in `project/`. Run npm commands from `project/`.

### Install verification

After installation, verify the toolchain and application:

```powershell
node --version
npm --version
cd project
npm run build
npm run lint
```

The build should complete successfully. Lint is currently not clean and may return existing errors, so review the lint output before making changes.

### First-time wallet setup

1. Install MetaMask in the browser.
2. Create or import a test wallet.
3. Select an EVM-compatible test network.
4. Obtain test-network ETH from a faucet.
5. Deploy or obtain the address of a compatible `ContentOwnership` contract.
6. Update `CONTRACT_ADDRESS` in `project/src/context/BlockchainContext.tsx`.
7. Start the application and approve account access.

## 10. Environment Configuration

The current application does not use environment variables or a `.env` file.

Configuration is embedded in source:

- Contract address: `project/src/context/BlockchainContext.tsx`
- Pinata API key and secret: `project/src/context/BlockchainContext.tsx`
- MetaMask provider: `window.ethereum`
- IPFS gateway: `https://ipfs.io/ipfs/`
- Ganache and alternate contract settings: `project/src/context/web3.tsx`

For production use, secrets and network addresses should be moved to environment configuration or a backend service. Browser applications cannot keep Pinata credentials secret once they are bundled into client JavaScript.

The deployed address in `BlockchainContext.tsx` and the alternate address in `web3.tsx` are different. Before deployment, confirm which contract deployment is active and update only the integration actually used by the application.

### Recommended environment variables

The project does not currently read environment variables. A production-ready setup may introduce the following configuration names:

| Variable | Example purpose |
|---|---|
| `VITE_CONTRACT_ADDRESS` | Active ContentOwnership contract address |
| `VITE_CHAIN_ID` | Required EVM network identifier |
| `VITE_IPFS_GATEWAY_URL` | Public IPFS read gateway |
| `PINATA_JWT` | Server-side Pinata authentication |
| `PINATA_API_KEY` | Legacy Pinata API key, used only by a secure backend |
| `PINATA_SECRET_API_KEY` | Legacy Pinata secret, never exposed to browser code |
| `VITE_APP_NAME` | Optional application display configuration |

Vite variables prefixed with `VITE_` are exposed to browser code and must never contain secrets.

### Network and account state

The application assumes that the selected MetaMask network and deployed contract network match. A mismatched network can cause contract initialization, call, or transaction failures.

Before testing:

- Confirm the selected wallet network.
- Confirm the contract chain and address.
- Ensure the wallet has enough test ETH for gas.
- Record the transaction hash for failed and successful operations.
- Use the same account consistently while registering or purchasing content.

## 11. Running the Application

From the repository root:

```powershell
cd project
npm run dev
```

Open the URL displayed by Vite, normally:

```text
http://localhost:5173
```

### Production build

```powershell
cd project
npm run build
npm run preview
```

### Lint checks

```powershell
cd project
npm run lint
```

Typical user flow:

1. Open the application.
2. Connect MetaMask.
3. Approve account access.
4. Register content or open the marketplace.
5. Complete an on-chain transaction in MetaMask.
6. Verify content using its IPFS hash.

### Windows development commands

```powershell
cd project
npm install
npm run dev
```

To open a specific port:

```powershell
npm run dev -- --port 4173
```

To build and serve the production output:

```powershell
npm run build
npm run preview -- --port 4173
```

### Troubleshooting

| Problem | Likely cause | Recommended check |
|---|---|---|
| MetaMask is not installed | No injected provider | Install or enable MetaMask |
| Wallet connection fails | Account request rejected or network unavailable | Reopen MetaMask and approve the request |
| Contract call fails | Wrong contract address or network | Compare address and chain ID |
| Upload fails | Pinata credentials or network request failed | Check browser and network console; rotate credentials |
| Transaction is pending | Wallet fee or network congestion | Inspect MetaMask activity and the chain explorer |
| Content is not found | Hash has no owner or wrong contract | Confirm exact IPFS hash and active deployment |
| File preview is missing | MIME type or gateway response unavailable | Open the IPFS URL directly |
| IPFS HEAD request fails | Gateway restrictions or unavailable content | Use another gateway or verify Pinata status |
| ESLint command fails | Existing source diagnostics | Review the files reported by ESLint |

Stop and inspect the browser console, MetaMask activity, network tab, and the contract transaction on an EVM explorer before changing source code.

## 12. API and Contract Documentation

ContentVerse does not expose a custom REST API. Its external interfaces are the Pinata HTTP API and Ethereum smart-contract calls.

### Pinata upload endpoint

```text
POST https://api.pinata.cloud/pinning/pinFileToIPFS
Content-Type: multipart/form-data
```

The response includes an `IpfsHash` value used as the on-chain content key.

### Smart-contract interface

| Method | Mutability | Purpose |
|---|---|---|
| `registerContent(hash,title,description,category,price)` | Transaction | Register content |
| `getContentInfo(hash)` | View | Get content metadata and owner |
| `getContentsByOwner(owner)` | View | Get an owner's content hashes |
| `getAllContentsForSale()` | View | Get hashes marked for sale |
| `getAvailableContentForSale()` | View | Get marketplace arrays |
| `listContentForSale(hash,price)` | Transaction | Mark content for sale |
| `buyContent(hash)` | Payable transaction | Purchase content |

### Contract events

- `ContentRegistered`
- `ContentListedForSale`
- `ContentPurchased`
- `ContentTransferred`

The active ABI is maintained in `project/src/context/BlockchainContext.tsx`. The public contract ABI must remain compatible with the address used by the application.

## 13. Dataset & Data Sources

ContentVerse does not depend on an external application dataset.

Its data sources are:

- Files selected by users
- Pinata/IPFS for uploaded file storage
- Ethereum contract state
- MetaMask account state
- Browser-visible file metadata

The on-chain `Content` structure contains:

| Field | Solidity type | Meaning |
|---|---|---|
| `owner` | `address` | Current owner |
| `title` | `string` | Content title |
| `description` | `string` | Optional description |
| `category` | `string` | Category name |
| `timestamp` | `uint256` | Unix registration timestamp |
| `price` | `uint256` | Sale price in Wei |
| `contentHash` | `string` | IPFS hash |

Do not upload confidential or sensitive files to public IPFS gateways or shared deployments without first defining the appropriate storage and privacy policy.

## 14. Methodology & Implementation

### Step 1: Wallet connection

The application checks `window.ethereum`, requests accounts from MetaMask, creates an Ethers browser provider and signer, and initializes an Ethers contract instance.

### Step 2: File upload

The selected file is sent to Pinata as multipart form data. Pinata returns an IPFS hash.

### Step 3: Content registration

The application validates category, file, title, and optional ETH sale price. The ETH value is converted to Wei and sent to `registerContent`.

The contract prevents duplicate registration by checking whether the hash already has a nonzero owner.

### Step 4: Ownership verification

`getContentInfo` is called with the IPFS hash. If the returned owner is the zero address, the UI reports that content was not found.

### Step 5: Owned-content retrieval

The contract returns hashes owned by the current account. The application reads each content record and performs an IPFS HEAD request to determine the MIME type.

### Step 6: Marketplace purchase

The marketplace reads sale prices and content metadata. The UI prevents the owner from purchasing their own content, converts ETH to Wei, and sends `buyContent`.

The contract:

- Checks that content exists
- Checks that it is for sale
- Prevents the owner from buying it
- Requires sufficient payment
- Changes the owner
- Sets the price to zero
- Updates owner lists
- Transfers funds to the seller
- Emits purchase and transfer events

### Step 7: Error presentation

The application uses React Toastify for user-facing errors and success states. Rejections and thrown errors are also logged to the browser console.

### Registration state transitions

```text
No wallet -> wallet connected -> file selected -> form valid
    -> IPFS upload -> transaction submitted -> transaction confirmed
    -> content registered -> form reset
```

A failure at Pinata upload or contract confirmation must leave the user with a visible error. The current implementation does not provide resumable uploads or retry state for partially completed registration.

### Purchase state transitions

```text
Marketplace loaded -> content selected -> buyer verified
    -> price converted to Wei -> transaction submitted
    -> ownership transferred -> price set to zero
    -> seller paid -> purchase complete
```

### State and data ownership

| State/data | Storage location | Lifetime |
|---|---|---|
| `isWalletConnected` | React `App` state | Browser session/component lifetime |
| `account` | `BlockchainContext` state | Until account change or page reload |
| `contract` | `BlockchainContext` state | Until account change or page reload |
| Upload form fields | Component state | Until submit or page change |
| Owned-content list | Component state | Until refetch or page change |
| Marketplace content | Component state | Until refetch or page change |
| Content and ownership | Solidity contract storage | Blockchain lifetime |
| Uploaded file | Pinata/IPFS | Depends on Pinata pinning and IPFS availability |

## 15. Results & Evaluation

The React application has been verified with the following commands:

```powershell
cd project
npm run build
npm run lint
```

### Build result

- Vite production build succeeds
- 1698 modules are transformed
- A production JavaScript bundle of approximately 581 KB is generated
- Vite reports a chunk larger than 500 KB

### Lint result

ESLint currently reports existing issues, including:

- Explicit `any` usage
- Unused variables
- React hook dependency warnings
- Fast-refresh export warnings

### Recommended validation

Before treating the project as production-ready:

- Test registration on a test network
- Test duplicate content registration
- Test owner and non-owner sale behavior
- Test failed, rejected, and confirmed transactions
- Test account switching
- Test every upload category and 100 MB limit
- Test Pinata failure handling
- Test unavailable and corrupted IPFS files
- Test the complete purchase and ownership-transfer flow
- Add automated unit and integration tests

The repository currently has no automated test suite or test script.

### Suggested test matrix

| Area | Test cases |
|---|---|
| Wallet | No provider, connection rejected, account selected, account changed, account disconnected |
| Upload form | Blank category, blank title, missing file, category MIME mismatch, 100 MB boundary |
| Pinata upload | Success, timeout, HTTP error, malformed response |
| Registration | Not connected, duplicate hash, confirmation success, confirmation failure |
| Verification | Blank hash, unknown hash, invalid hash, known content, IPFS preview |
| Owned content | Empty owner, one item, multiple categories, IPFS HEAD failure |
| Marketplace | No sale items, filter categories, owner item, non-owner item |
| Purchase | Self-purchase, insufficient funds, rejected transaction, success, duplicate submission |
| Contract | Duplicate registration, unauthorized listing, zero price, missing content, ownership transfer |
| Responsive UI | Mobile, tablet, desktop, long titles, long hashes |

### Security validation checklist

- Revoke and replace browser-embedded Pinata credentials
- Confirm that no private keys or live secrets exist in source
- Review every external URL for HTTPS usage
- Test contract behavior on a local or test network before public deployment
- Add access-control and upgrade decisions appropriate for the deployed contract
- Verify transaction value calculations
- Review purchase transfer behavior for reentrancy and failed transfers
- Ensure uploaded content privacy matches public IPFS storage
- Validate all user input before contract calls
- Use a secret scanner and dependency audit before each release

### Deployment considerations

The Vite frontend can be hosted on a static web host, but it must be configured with the final contract address and chain.

A production deployment should include:

- A secure Pinata upload backend or signed-upload flow
- Contract deployment verification
- Environment-specific chain configuration
- A catch-all or SPA routing configuration for `/`
- HTTP security headers
- A stable public IPFS gateway or fallback gateways
- Runtime error and transaction monitoring
- A documented rollback and credential-rotation process

## 16. Limitations

- The application has no custom backend.
- Pinata credentials are stored in browser source in the current implementation.
- Public IPFS content is not inherently private.
- The contract address must be deployed manually and configured in source.
- The alternate `web3.tsx` implementation uses a different contract address and Ganache provider.
- The active dApp does not contain environment-based network switching.
- No authentication layer exists beyond wallet ownership.
- No automated test suite is included.
- No persistent application database or off-chain upload history is included.
- No contract deployment scripts or Hardhat/Foundry configuration are present.
- The contract may contain duplicate or unused event definitions.
- Solidity purchase transfer behavior uses `seller.transfer(price)`, which is sensitive to gas and transfer restrictions.
- The contract does not provide an explicit listing-removal function for sellers.
- Some read operations do not validate wallet/account prerequisites consistently.
- The UI bundle currently exceeds Vite's standard 500 KB chunk warning threshold.
- Screenshots, hosted demo documentation, and benchmark data are not included.

Additional implementation considerations:

- The duplicate Solidity event `ContentTransferred(uint256 contentId, address from, address to)` is declared but not emitted as the primary transfer event.
- `removeContentFromOwner` uses an O(n) search and array swap/pop operation.
- No pagination or result limits are present in owner and marketplace retrieval methods.
- Content identity is a caller-supplied string rather than a cryptographic hash generated by the contract.
- The smart contract does not encrypt, pin, or control access to uploaded files.
- Public IPFS gateway availability and latency are outside the application's control.
- Browser-side account state is recreated after a reload and must be reconnected.
- No persisted analytics or audit dashboard is included.

## 17. Future Scope

Potential improvements include:

- Move Pinata credentials behind a secure backend
- Add `.env` configuration for contract addresses and network settings
- Rotate any currently exposed Pinata credentials
- Remove or clearly designate the unused Web3 integration
- Add contract deployment scripts and network configuration
- Add automated unit tests for React components
- Add smart-contract unit and integration tests
- Add Playwright or Cypress end-to-end tests
- Add an IPFS gateway fallback
- Add server-side or signed Pinata uploads
- Add wallet account-disconnection support
- Improve loading, empty, and transaction state handling
- Add pagination for owner and marketplace inventories
- Cache or deduplicate IPFS metadata requests
- Split `BlockchainContext` into smaller wallet, IPFS, and contract modules
- Reduce the JavaScript bundle through code splitting
- Resolve all ESLint errors and warnings
- Add contract events for all sale and ownership state changes
- Add contract pausing or access controls if operationally required
- Add monitoring and error reporting
- Add screenshots and a hosted demo
- Add a project license and formal contribution guide

## 18. Contributing

Contributions are welcome through focused issues and pull requests.

### Recommended workflow

1. Fork or clone the repository.
2. Create a focused branch.
3. Activate or install the required Node.js environment.
4. Install dependencies in `project/`.
5. Make a small, reviewable change.
6. Run build and lint checks.
7. Test wallet, upload, verification, and purchase flows.
8. Update documentation when behavior or configuration changes.
9. Submit a pull request with implementation and validation details.

### Blockchain change guidance

When modifying the contract or ABI:

- Test the contract on a test network
- Keep frontend ABI signatures synchronized
- Verify all return types and array shapes
- Test duplicate registration
- Test zero-price and sale-state behavior
- Test purchase and failed-payment paths
- Test owner updates and owner-list removal
- Record the deployed contract address
- Document migration requirements for existing deployments

### UI change guidance

- Preserve wallet-based route gating
- Preserve transaction success and failure notifications
- Preserve category and file-type validation
- Verify responsive layouts and accessible controls
- Test account changes and disconnected-wallet states

### Pull request checklist

Before submitting a pull request:

- [ ] Changes are limited to a clearly described purpose
- [ ] `npm run build` succeeds
- [ ] Relevant lint diagnostics are documented or resolved
- [ ] Wallet connection behavior was tested
- [ ] Registration and verification behavior were tested
- [ ] Purchase behavior was tested on a test network
- [ ] Contract ABI changes remain synchronized with source
- [ ] No credentials or private keys were added
- [ ] README documentation was updated
- [ ] Screenshots are included for visible UI changes
- [ ] Known limitations are explicitly documented

## 19. License

No license file is currently included in this repository.

Until a license is added, users should not assume permission to redistribute, modify, or reuse the project in another publication or product.

Project maintainers should add a license appropriate for the project, such as MIT or Apache-2.0, before public redistribution.

## 20. Authors & Acknowledgements

### Authors

No formal author or maintainer metadata is currently documented in the repository. Contributors should be identified through Git history and repository documentation.

### Acknowledgements

This project builds on concepts and open-source software from:

- Ethereum and EVM smart-contract development
- Solidity
- MetaMask browser wallet integration
- Ethers.js
- IPFS and Pinata
- React and the surrounding JavaScript ecosystem
- Vite and TypeScript
- Tailwind CSS
- Ethereum decentralized application patterns

The project also depends on the security and infrastructure properties of Ethereum-compatible networks, MetaMask, Pinata, IPFS gateways, and npm packages. Maintainers should review changes and upstream notices for all external components.

The respective licenses and notices for third-party dependencies should be reviewed before redistribution.
