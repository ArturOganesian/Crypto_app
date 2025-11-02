import { Layout, Typography } from "antd";
import { useContext } from "react";
import CryptoContext from "../../context/crypto-context";
import PortfolioChart from "../PortfolioChart";
import AssetTable from "../AssetTable";
const contentStyle = {
    textAlign: "center",
    minHeight: "calc(100vh - 60px)",
    color: "#fff",
    backgroundColor: "#001529",
    padding: "16px",
};

const AppContent = () => {
    const { assets, crypto } = useContext(CryptoContext);

    const cryptoPriceMap = crypto.reduce((acc, coin) => {
        acc[coin.id] = coin.price;
        return acc;
    }, {});

    return (
        <Layout.Content style={contentStyle}>
            <Typography.Title
                level={3}
                style={{
                    textAlign: "left",
                    color: "white",
                }}
            >
                Portfolio{" "}
                {assets
                    .map((asset) => {
                        return asset.amount * cryptoPriceMap[asset.id];
                    })
                    .reduce((sum, current) => {
                        return (sum += current);
                    }, 0)
                    .toFixed(2)}
                $
            </Typography.Title>
            <PortfolioChart />
            <AssetTable />
        </Layout.Content>
    );
};

export default AppContent;
