const { ethers, upgrades } = require("hardhat");

async function main() {

    const AuctionMarketUpgradeable =
        await ethers.getContractFactory(
            "AuctionMarketUpgradeable"
        );

    console.log("Deploying proxy...");

    const proxy =
        await upgrades.deployProxy(
            AuctionMarketUpgradeable,
            [],
            {
                initializer: "initialize",
                kind: "uups"
            }
        );

    await proxy.waitForDeployment();

    console.log(
        "Proxy deployed to:",
        await proxy.getAddress()
    );
}

main().catch((error) => {

    console.error(error);

    process.exitCode = 1;
});