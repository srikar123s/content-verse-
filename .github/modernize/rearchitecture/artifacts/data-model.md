# Data Model

## Persistence model

The primary on-chain data model is `Content` in `project/contracts/ContentOwnership.sol:5`.

| Field | Solidity type | Purpose |
|---|---|---|
| `owner` | `address` | Current registered owner |
| `title` | `string` | Display title |
| `description` | `string` | Optional description |
| `category` | `string` | UI category/filter value |
| `timestamp` | `uint256` | Registration block timestamp |
| `price` | `uint256` | Wei price; zero means not for sale |
| `contentHash` | `string` | Pinata/IPFS hash and lookup key |

## On-chain mappings and collections

- `contents: mapping(string => Content)`: content hash is the primary key.
- `ownerContents: mapping(address => string[])`: content hashes owned by an address.
- `allContentHashes: string[]`: every registered content hash.

## Relationships

- One Ethereum address owns zero or more content records.
- One content record has exactly one current owner and a single IPFS hash.
- Purchase changes ownership, removes the hash from the seller list, and appends it to the buyer list.
- Purchase sets `price` to zero, which removes the item from marketplace sale state.

## Contract events

- `ContentRegistered`
- `ContentListedForSale`
- `ContentPurchased`
- `ContentTransferred`

## UI representations

- The context converts Wei prices to ETH strings using `ethers.formatEther`.
- Marketplace items include `hash`, `title`, `description`, `category`, `timestamp`, `price`, `fileType`, and `owner`.
- Verified content includes `owner`, `title`, `description`, `category`, `timestamp`, `price`, and `ipfsHash`.
