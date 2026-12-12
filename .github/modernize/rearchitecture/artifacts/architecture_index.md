# Architecture Index

## Implementation Guide

This index is not the full contract. Do not implement from this file alone; follow the artifact paths below.

### Global artifacts

- `project-structure.md`: project layout and functional domains.
- `tech-stack.md`: existing languages, dependencies, build, and validation facts.
- `data-model.md`: existing on-chain entity, mappings, relationships, and UI representations.
- `unit_graph.yaml`: unit boundaries, entrypoints, signatures, and shared references.
- `shared_modules.yaml`: read `BlockchainContext` if touching shared wallet/blockchain state.
- `cross_unit_state.yaml`: wallet/account state flows between units.
- `wire_contracts.yaml`: Pinata and smart-contract contracts.

### Unit: wallet-connection

- external trigger: initial `/` route and header wallet controls.
- must read: `units/wallet-connection/behavior.yaml`, `units/wallet-connection/bindings.yaml`, `units/wallet-connection/unit_decomposition.yaml`.
- relevant global rows: `BlockchainContext` shared module; wallet-account cross-unit flows; MetaMask contract/global wire row.
- before DONE report: artifacts read, wallet rejection/retry behavior, account-state evidence, and build/lint evidence.

### Unit: content-registration

- external trigger: Register Content → Upload Content.
- must read: `units/content-registration/behavior.yaml`, `units/content-registration/bindings.yaml`, `units/content-registration/unit_decomposition.yaml`.
- relevant global rows: `BlockchainContext` fields `uploadToIPFS` and `registerContent`; Pinata contract; wallet-account flow.
- before DONE report: artifacts read, validation and side-effect behavior, unresolved Pinata credentials, and build/lint evidence.

### Unit: ownership-verification

- external trigger: Verify Ownership tab.
- must read: `units/ownership-verification/behavior.yaml`, `units/ownership-verification/bindings.yaml`, `units/ownership-verification/unit_decomposition.yaml`.
- relevant global rows: `BlockchainContext.verifyContent`; contract ABI.
- before DONE report: artifacts read, not-found behavior, content preview behavior, and build/lint evidence.

### Unit: owned-content

- external trigger: My Content tab.
- must read: `units/owned-content/behavior.yaml`, `units/owned-content/bindings.yaml`, `units/owned-content/unit_decomposition.yaml`.
- relevant global rows: `BlockchainContext.getUserContent`; wallet-account flow; IPFS gateway contract.
- before DONE report: artifacts read, category-filter behavior, empty/loading states, and build/lint evidence.

### Unit: marketplace-purchase

- external trigger: Buy Content page.
- must read: `units/marketplace-purchase/behavior.yaml`, `units/marketplace-purchase/bindings.yaml`, `units/marketplace-purchase/unit_decomposition.yaml`.
- relevant global rows: `BlockchainContext.getAvailableContentForSale` and `buyContent`; smart-contract purchase ABI and Wei semantics.
- before DONE report: artifacts read, own-content/purchase rejection behavior, transaction result, and build/lint evidence.
