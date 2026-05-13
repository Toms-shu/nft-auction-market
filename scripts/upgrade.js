const { ethers, upgrades } = require("hardhat");

async function main() {

    const proxyAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

    const AuctionMarketUpgradeableV2 =
        await ethers.getContractFactory(
            "AuctionMarketUpgradeableV2"
        );

    console.log("Upgrading...");

    const upgraded =
        await upgrades.upgradeProxy(
            proxyAddress,
            AuctionMarketUpgradeableV2
        );

    console.log(
        "Upgraded Successfully"
    );

    console.log(
        "Version:",
        await upgraded.version()
    );
}

main().catch((error) => {

    console.error(error);

    process.exitCode = 1;
});