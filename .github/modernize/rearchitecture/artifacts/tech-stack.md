# Tech Stack

## Runtime and language

- TypeScript/TSX: strict mode targeting ES2020 in `project/tsconfig.app.json`.
- React 18.3.1.
- React DOM 18.3.1.
- React Router DOM 7.4.0.
- Vite 5.4.15 from the build output, declared as `^5.4.2`.
- Tailwind CSS 3.4.1.
- Solidity `^0.8.0`.

## Blockchain and storage

- ethers 6.13.5 for MetaMask/browser-provider contract calls.
- Web3 4.16.0 in a separate, apparently unused `project/src/context/web3.tsx` module.
- Pinata HTTP API for IPFS file uploads.
- Public IPFS gateway `https://ipfs.io/ipfs/<hash>` for reads.
- MetaMask injected Ethereum provider.

## Supporting libraries

- axios 1.8.4 for Pinata uploads.
- react-dropzone 14.2.3 for file selection.
- react-toastify 10.0.4 for notifications.
- lucide-react 0.344.0 for icons.
- ESLint 9.9.1 with TypeScript and React hooks plugins.

## Configuration and build

- `project/package.json:7` defines dev/build/lint/preview scripts.
- `project/vite.config.ts` registers the React plugin.
- `project/tailwind.config.js` scans `index.html` and `src/**/*.{js,ts,jsx,tsx}`.
- `project/tsconfig.app.json` enables strict TypeScript and `noEmit`.
- No test framework or test scripts are configured.

## Validation

- Production build succeeds with Vite.
- The build emits a 581.01 kB JavaScript bundle and a chunk-size warning.
- Lint currently fails with 14 errors and 3 warnings.

## Existing constraints and risks

- Pinata API credentials are embedded in browser source and exposed to every client.
- The deployed contract address differs from the alternate address in `project/src/context/web3.tsx`.
- `project/src/context/web3.tsx` uses a Ganache provider and is not imported by the application entry or shell.
- No environment-variable or secret configuration is used.
