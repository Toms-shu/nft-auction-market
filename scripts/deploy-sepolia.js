const { ethers } = require("hardhat");

async function main() {

    // Sepolia ETH/USD Price Feed
    const priceFeed = "0x694AA1769357215DE4FAC081bf1f309aDC325306";

    // deploy NFT
    const MyNFT = await ethers.getContractFactory("MyNFT");

    const nft = await MyNFT.deploy();

    await nft.waitForDeployment();

    console.log("MyNFT deployed to:",
        await nft.getAddress()
    );

    // deploy AuctionMarket
    const AuctionMarket =
        await ethers.getContractFactory(
            "AuctionMarket"
        );

    const market =
        await AuctionMarket.deploy(priceFeed);

    await market.waitForDeployment();

    console.log(
        "AuctionMarket deployed to:",
        await market.getAddress()
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});