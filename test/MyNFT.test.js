const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyNFT", function () {

    let nft;
    let owner;
    let user1;

    beforeEach(async function () {

        [owner, user1] = await ethers.getSigners();

        const MyNFT = await ethers.getContractFactory("MyNFT");

        nft = await MyNFT.deploy();

        await nft.waitForDeployment();
    });

    it("Should mint NFT correctly", async function () {

        await nft.mintNFT(user1.address);

        expect(
            await nft.ownerOf(0)
        ).to.equal(user1.address);

    });

});