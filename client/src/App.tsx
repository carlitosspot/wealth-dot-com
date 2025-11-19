import { useState, useEffect, useMemo } from "react";
import React from "react";
import "./App.css";

interface Asset {
  id: string;
  nickname: string;
  balanceCurrent: number;
  primaryAssetCategory: string;
  wealthAssetType: string;
}

type GroupedAssets = Record<string, Record<string, Asset[]>>;

function App() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/assets");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setAssets(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchAssets();
  }, []);

  // Use useMemo to transform the flat asset list into a
  // grouped structure. This computation only re-runs if the assets array changes.
  const groupedAssets = useMemo((): GroupedAssets => {
    if (!assets) return {};
    return assets.reduce<GroupedAssets>((acc, asset) => {
      const category = asset.primaryAssetCategory;
      const subcategory = asset.wealthAssetType;

      if (!acc[category]) {
        acc[category] = {};
      }
      if (!acc[category][subcategory]) {
        acc[category][subcategory] = [];
      }
      acc[category][subcategory].push(asset);
      return acc;
    }, {});
  }, [assets]);

  if (loading) {
    return <div>Loading assets...</div>;
  }

  if (error) {
    return <div>Error fetching assets: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Wealth.com Asset Overview</h1>
      <table>
        <thead>
          <tr>
            <th>Category / Subcategory / Asset</th>
            <th className="balance-header">Balance</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(groupedAssets).map(([category, subcategories]) => (
            // Using React.Fragment for grouping without adding extra DOM nodes
            <React.Fragment key={category}>
              <tr className="category-row">
                <td>{category}</td>
                <td>{/* Balance for category could go here if needed */}</td>
              </tr>
              {Object.entries(subcategories).map(([subcategory, items]) => (
                <React.Fragment key={subcategory}>
                  <tr className="subcategory-row">
                    <td>{subcategory}</td>
                    <td>{/* Balance for subcategory could go here */}</td>
                  </tr>
                  {items.map((item) => (
                    <tr key={item.id} className="item-row">
                      <td>{item.nickname}</td>
                      <td className="balance-cell">
                        {item.balanceCurrent.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
