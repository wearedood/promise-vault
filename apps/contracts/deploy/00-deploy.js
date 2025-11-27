const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying PromiseVault with account:", deployer.address);
  console.log("Account balance:", (await deployer.getBalance()).toString());

  const PromiseVault = await hre.ethers.getContractFactory("PromiseVault");
  const promiseVault = await PromiseVault.deploy();

  await promiseVault.deployed();

  console.log("PromiseVault deployed to:", promiseVault.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
