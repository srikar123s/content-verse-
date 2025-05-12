import Web3 from "web3";

const contractABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "contentHash", "type": "string" },
            { "internalType": "string", "name": "title", "type": "string" },
            { "internalType": "string", "name": "description", "type": "string" },
            { "internalType": "string", "name": "category", "type": "string" },
            { "internalType": "uint256", "name": "price", "type": "uint256" }
        ],
        "name": "registerContent",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "string", "name": "contentHash", "type": "string" }
        ],
        "name": "getContentInfo",
        "outputs": [
            { "internalType": "address", "name": "owner", "type": "address" },
            { "internalType": "string", "name": "title", "type": "string" },
            { "internalType": "string", "name": "description", "type": "string" },
            { "internalType": "string", "name": "category", "type": "string" },
            { "internalType": "uint256", "name": "timestamp", "type": "uint256" },
            { "internalType": "uint256", "name": "price", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "address", "name": "owner", "type": "address" }
        ],
        "name": "getContentsByOwner",
        "outputs": [
            { "internalType": "string[]", "name": "", "type": "string[]" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getAllContentsForSale",
        "outputs": [
            { "internalType": "string[]", "name": "", "type": "string[]" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getAvailableContentForSale",
        "outputs": [
            { "internalType": "string[]", "name": "hashes", "type": "string[]" },
            { "internalType": "string[]", "name": "titles", "type": "string[]" },
            { "internalType": "string[]", "name": "descriptions", "type": "string[]" },
            { "internalType": "string[]", "name": "categories", "type": "string[]" },
            { "internalType": "uint256[]", "name": "timestamps", "type": "uint256[]" },
            { "internalType": "uint256[]", "name": "prices", "type": "uint256[]" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "string", "name": "contentHash", "type": "string" }
        ],
        "name": "buyContent",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    }
];
const web3 = new Web3(Web3.givenProvider || "HTTP://127.0.0.1:7545"); // Connect to Ganache

const contractAddress = "0xdD18aa0521B78662415B5218A8F9389aB2DDca15"; // Replace with deployed contract address
const contract = new web3.eth.Contract(contractABI, contractAddress);

export { web3, contract };

export async function buyContent(contentHash: string, price: number) {
    const accounts = await web3.eth.getAccounts();
    await contract.methods.buyContent(contentHash).send({
        from: accounts[0],
        value: web3.utils.toWei(price.toString(), "ether"),
        gas: "2000000",
    });
}
