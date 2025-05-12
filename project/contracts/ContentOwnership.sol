// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ContentOwnership {
    struct Content {
        address owner;
        string title;
        string description;
        string category;
        uint256 timestamp;
        uint256 price; // Price in Wei (0 means not for sale)
        string contentHash;
    }

    mapping(string => Content) public contents;
    mapping(address => string[]) private ownerContents;
    string[] private allContentHashes; // 🔥 Store all content hashes for retrieval

    event ContentRegistered(address indexed owner, string contentHash, string title, string category, uint256 price);
    event ContentListedForSale(address indexed owner, string contentHash, uint256 price);
    event ContentPurchased(address indexed buyer, string contentHash, uint256 price);
    event ContentTransferred(uint256 contentId, address from, address to);

    function registerContent(
        string memory contentHash,
        string memory title,
        string memory description,
        string memory category,
        uint256 price
    ) public {
        require(contents[contentHash].owner == address(0), "Content already registered");

        contents[contentHash] = Content(msg.sender, title, description, category, block.timestamp, price, contentHash);
        ownerContents[msg.sender].push(contentHash);
        allContentHashes.push(contentHash);

        emit ContentRegistered(msg.sender, contentHash, title, category, price);
    }

    function getContentInfo(string memory contentHash) 
        public 
        view 
        returns (address, string memory, string memory, string memory, uint256, uint256, string memory) 
    {
        require(contents[contentHash].owner != address(0), "Content not found");
        Content memory content = contents[contentHash];
        return (content.owner, content.title, content.description, content.category, content.timestamp, content.price, content.contentHash);
    }

    function getContentsByOwner(address owner) public view returns (string[] memory) {
        return ownerContents[owner];
    }

    function getAllContentsForSale() public view returns (string[] memory) {
        uint256 saleCount = 0;

        for (uint256 i = 0; i < allContentHashes.length; i++) {
            if (contents[allContentHashes[i]].price > 0) {
                saleCount++;
            }
        }

        string[] memory forSaleHashes = new string[](saleCount);
        uint256 index = 0;

        for (uint256 i = 0; i < allContentHashes.length; i++) {
            if (contents[allContentHashes[i]].price > 0) {
                forSaleHashes[index] = allContentHashes[i];
                index++;
            }
        }

        return forSaleHashes;
    }

    function getAvailableContentForSale() public view returns (
        string[] memory hashes, 
        string[] memory titles, 
        string[] memory descriptions, 
        string[] memory categories, 
        uint256[] memory timestamps, 
        uint256[] memory prices
    ) {
        uint256 length = 0;
        
        // Count the number of available contents for sale
        for (uint256 i = 0; i < allContentHashes.length; i++) {
            if (contents[allContentHashes[i]].price > 0) {
                length++;
            }
        }

        // Allocate memory for arrays
        hashes = new string[](length);
        titles = new string[](length);
        descriptions = new string[](length);
        categories = new string[](length);
        timestamps = new uint256[](length);
        prices = new uint256[](length);

        uint256 index = 0;
        for (uint256 i = 0; i < allContentHashes.length; i++) {
            if (contents[allContentHashes[i]].price > 0) {
                Content memory c = contents[allContentHashes[i]];
                hashes[index] = c.contentHash;
                titles[index] = c.title;
                descriptions[index] = c.description;
                categories[index] = c.category;
                timestamps[index] = c.timestamp;
                prices[index] = c.price;
                index++;
            }
        }

        return (hashes, titles, descriptions, categories, timestamps, prices);
    }

    function listContentForSale(string memory contentHash, uint256 price) public {
        require(contents[contentHash].owner == msg.sender, "Not the owner");
        require(price > 0, "Price must be greater than zero");

        contents[contentHash].price = price;
        emit ContentListedForSale(msg.sender, contentHash, price);
    }
    function buyContent(string memory contentHash) external payable {
    require(contents[contentHash].owner != address(0), "Content does not exist");
    require(contents[contentHash].price > 0, "Content not for sale");
    require(msg.sender != contents[contentHash].owner, "Owner cannot buy own content");
    require(msg.value >= contents[contentHash].price, "Insufficient funds");

    address payable seller = payable(contents[contentHash].owner);
    uint256 price = contents[contentHash].price;

    // Transfer ownership before sending funds
    contents[contentHash].owner = msg.sender;
    contents[contentHash].price = 0; // Mark as not for sale

    // Remove content from old owner's list
    removeContentFromOwner(seller, contentHash);

    // Add content to new owner's list
    ownerContents[msg.sender].push(contentHash);

    // Transfer funds to seller
    seller.transfer(price);

    // 🔥 Emit an event for ownership transfer
    emit ContentTransferred(0, seller, msg.sender);  // Adjust if you have contentId logic

    emit ContentPurchased(msg.sender, contentHash, price);
}

// 🔥 Helper function to remove content from previous owner
function removeContentFromOwner(address owner, string memory contentHash) private {
    uint256 length = ownerContents[owner].length;
    for (uint256 i = 0; i < length; i++) {
        if (keccak256(abi.encodePacked(ownerContents[owner][i])) == keccak256(abi.encodePacked(contentHash))) {
            ownerContents[owner][i] = ownerContents[owner][length - 1]; // Move last element to current index
            ownerContents[owner].pop(); // Remove last element
            break;
        }
    }
}
}
