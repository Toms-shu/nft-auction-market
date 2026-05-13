// const { expect } = require("chai");
// const { ethers } = require("hardhat");

// describe("AuctionMarket", function () {
//           let nft;
//           let market;

//           let owner;
//           let seller;
//           let bidder1;
//           let bidder2;

//           beforeEach(async function () {
//                     [owner, seller, bidder1, bidder2] = await ethers.getSigners();

//                     // deploy nft
//                     const MyNFT = await ethers.getContractFactory("MyNFT");
//                     nft = await MyNFT.deploy();
//                     await nft.waitForDeployment();

//                     // deploy market
//                     const AuctionMarket = await ethers.getContractFactory("AuctionMarket");
//                     market = await AuctionMarket.deploy();
//                     await market.waitForDeployment();

//                     // mint nft
//                     await nft.mintNFT(seller.address);
//           });

//           it("Should create auction correctly", async function () {
//                               //approve market
//                               await nft.connect(seller).approve(
//                                         await market.getAddress(),
//                                         0
//                               );

//                               // create auction
//                               await market.connect(seller).createAuction(
//                                         await nft.getAddress(),
//                                         0,
//                                         3600
//                               );

//                               const auction = await market.auctions(0);

//                               expect(auction.seller).to.equal(seller.address);
//           });

//           it("Should accept bids correctly", async function () {
//                               await nft.connect(seller).approve(
//                                         await market.getAddress(),
//                                         0
//                               );

//                               await market.connect(seller).createAuction(
//                                         await nft.getAddress(),
//                                         0,
//                                         3600
//                               );

//                               await market.connect(bidder1).bid(
//                                         0,
//                                         {
//                                                   value: ethers.parseEther("1")
//                                         }
//                               );

//                               const auction = await market.auctions(0);

//                               expect(auction.highestBidder).to.equal(bidder1.address);
//           });
// });



// const { expect } = require("chai");
// const { ethers } = require("hardhat");

// describe("AuctionMarket", function () {

//     let nft;
//     let market;
//     let mockFeed;

//     let owner;
//     let seller;
//     let bidder1;
//     let bidder2;

//     beforeEach(async function () {

//         [owner, seller, bidder1, bidder2] =
//             await ethers.getSigners();

//         // deploy mock oracle

//         const MockV3Aggregator =
//             await ethers.getContractFactory(
//                 "MockV3Aggregator"
//             );

//         mockFeed =
//             await MockV3Aggregator.deploy(
//                 2000n * 10n ** 8n
//             );

//         await mockFeed.waitForDeployment();

//         // deploy nft

//         const MyNFT =
//             await ethers.getContractFactory("MyNFT");

//         nft = await MyNFT.deploy();

//         await nft.waitForDeployment();

//         // deploy market

//         const AuctionMarket =
//             await ethers.getContractFactory(
//                 "AuctionMarket"
//             );

//         market =
//             await AuctionMarket.deploy(
//                 await mockFeed.getAddress()
//             );

//         await market.waitForDeployment();

//         // mint nft

//         await nft.mintNFT(seller.address);
//     });

//     it("Should create auction correctly", async function () {

//         await nft.connect(seller).approve(
//             await market.getAddress(),
//             0
//         );

//         await market.connect(seller).createAuction(
//             await nft.getAddress(),
//             0,
//             3600
//         );

//         const auction =
//             await market.auctions(0);

//         expect(
//             auction.seller
//         ).to.equal(seller.address);
//     });

//     it("Should accept bids correctly", async function () {

//         await nft.connect(seller).approve(
//             await market.getAddress(),
//             0
//         );

//         await market.connect(seller).createAuction(
//             await nft.getAddress(),
//             0,
//             3600
//         );

//         await market.connect(bidder1).bid(
//             0,
//             {
//                 value: ethers.parseEther("1")
//             }
//         );

//         const auction =
//             await market.auctions(0);

//         expect(
//             auction.highestBidder
//         ).to.equal(bidder1.address);
//     });

//     it("Should convert ETH to USD correctly", async function () {

//         const price =
//             await market.getLatestPrice();

//         expect(price).to.equal(
//             2000n * 10n ** 18n
//         );
//     });

// });



const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AuctionMarket", function () {

    let nft;
    let market;
    let mockFeed;
    let mockERC20;

    let owner;
    let seller;
    let bidder1;
    let bidder2;

    beforeEach(async function () {

        [owner, seller, bidder1, bidder2] =
            await ethers.getSigners();

        // deploy mock oracle
        const MockV3Aggregator = await ethers.getContractFactory("MockV3Aggregator");
        mockFeed = await MockV3Aggregator.deploy(2000n * 10n ** 8n);
        await mockFeed.waitForDeployment();

        // deploy nft
        const MyNFT = await ethers.getContractFactory("MyNFT");
        nft = await MyNFT.deploy();
        await nft.waitForDeployment();

        // deploy market
        const AuctionMarket = await ethers.getContractFactory("AuctionMarket");
        market = await AuctionMarket.deploy(await mockFeed.getAddress());
        await market.waitForDeployment();

        // deploy MockERC20
        const MockERC20 = await ethers.getContractFactory("MockERC20");
        // 创建一个mockERC20实例
        mockERC20 = await MockERC20.deploy();
        // 给ERC20设置 USD feed
        await market.setTokenPriceFeed(await mockERC20.getAddress(), await mockFeed.getAddress());
        await mockERC20.waitForDeployment();

        // mint nft
        await nft.mintNFT(seller.address);

    });

    // 创建拍卖
    it("Should create auction correctly", async function () {
        await nft.connect(seller).approve(await market.getAddress(), 0);
        await market.connect(seller).createAuction(await nft.getAddress(), 0, 3600, await mockERC20.getAddress());
        const auction = await market.auctions(0);
        expect(auction.seller).to.equal(seller.address);
    });

    // 出价
    // it("Should accept bids correctly", async function () {
    //     await nft.connect(seller).approve(await market.getAddress(), 0);
    //     await market.connect(seller).createAuction(await nft.getAddress(), 0, 3600, await mockERC20.getAddress());
    //     await market.connect(bidder1).bid( 0, {value: ethers.parseEther("1")});
    //     const auction = await market.auctions(0);
    //     expect(auction.highestBidder).to.equal(bidder1.address);
    // });

    // 预言机交易对
    it("Should convert ETH to USD correctly", async function () {
        const price = await market.getLatestPrice();
        expect(price).to.equal(2000n * 10n ** 18n);
    });

    // ERC20代币拍卖
    it("Should accept ERC20 bids correctly", async function () {
        // 铸币tokenId=1
        await nft.mintNFT(owner.address);
        // 授权给拍卖市场，成交之后转给竞拍者的
        await nft.connect(owner).approve(await market.getAddress(), 1);
        // 创建拍卖，参数：NFT集合地址， 拍卖列表第1个拍卖即tokenId为1的NFT，有效时间1H, ERC20代币地址
        await market.createAuction(await nft.getAddress(), 1, 3600, await mockERC20.getAddress());
        // 转账给bidder,方便一会竞拍
        await mockERC20.transfer(bidder1.address, ethers.parseEther("100"));
        // 链接bidder1,并授权给拍卖市场10个ETH，方便一会儿转账
        await mockERC20.connect(bidder1).approve(await market.getAddress(), ethers.parseEther("10"));
        // bidder1竞拍
        await market.connect(bidder1).bid(1, ethers.parseEther("10"));
        // 获取竞拍信息
        const auctionData = await market.auctions(1);

        //检查结果
        expect(auctionData.highestBidder).to.equal(bidder1.address);
        expect(auctionData.highestBidUsd).to.equal(20000n * 10n ** 18n );


    });

});