const { PrismaClient } = require("@prisma/client");
const fs = require("fs/promises");
const path = require("path");

// Instantiate Prisma Client
const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding...");

  // Clean the database before seeding to ensure a fresh start
  await prisma.asset.deleteMany();
  console.log("Deleted existing assets.");

  // 1. Read and parse the JSON file
  // The path is relative to this script file
  const assetsPath = path.join(__dirname, "..", "full_stack-assets.json");
  const assetsFile = await fs.readFile(assetsPath, "utf-8");
  const assetsData = JSON.parse(assetsFile);

  // 2. Loop through each asset and create a record in the database
  for (const asset of assetsData) {
    // CRITICAL STEP: The 'assetInfo' field is a stringified JSON object.
    // We must parse it to access its contents and store it as a proper JSON object.
    const assetInfoParsed = JSON.parse(asset.assetInfo);

    await prisma.asset.create({
      data: {
        assetId: asset.assetId,
        nickname: assetInfoParsed.nickname, // Extracted from the parsed JSON
        balanceCurrent: asset.balanceCurrent,
        primaryAssetCategory: asset.primaryAssetCategory,
        wealthAssetType: asset.wealthAssetType,
        assetInfoJson: assetInfoParsed, // Store the entire parsed object
        holdingsJson: asset.holdings || null, // Handle cases where holdings might be null
      },
    });
  }
  console.log(`Seeding finished. Created ${assetsData.length} assets.`);
}

// Execute the main function and handle potential errors
main()
  .catch((e) => {
    console.error("An error occurred during seeding:");
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    // Ensure the Prisma Client disconnects after the script is done
    await prisma.$disconnect();
  });
