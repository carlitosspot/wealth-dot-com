const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");
const path = require("path");

// Load environment variables from the .env file in the current directory
require("dotenv").config();

const prisma = new PrismaClient();

const app = express();
const PORT = process.env.PORT || 3001;

// --- Middleware ---
// Enable Cross-Origin Resource Sharing for our frontend to access the API
app.use(cors());
// Enable parsing of JSON bodies in incoming requests
app.use(express.json());

// --- API Routes ---

// The single endpoint to get all assets for the list view
app.get("/api/assets", async (req, res) => {
  try {
    const assets = await prisma.asset.findMany({
      // Select only the data needed by the frontend
      // to prevent over-fetching and keep the API response lightweight.
      select: {
        id: true, // Essential for React keys
        nickname: true,
        balanceCurrent: true,
        primaryAssetCategory: true,
        wealthAssetType: true,
      },
      // Ensure a consistent order for the data
      orderBy: {
        createdAt: "asc",
      },
    });
    res.json(assets);
  } catch (error) {
    console.error("Failed to fetch assets:", error);
    // Send a generic error message to the client
    res.status(500).json({ error: "An error occurred while fetching assets." });
  }
});

// --- Server Startup ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
