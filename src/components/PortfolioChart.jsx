import React, { useContext } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
import CryptoContext from "../context/crypto-context";
import { capitalize } from "../utils";
ChartJS.register(ArcElement, Tooltip, Legend);

const PortfolioChart = () => {
  const {crypto,assets} = useContext(CryptoContext);

  console.log(assets)
    const data = {
        labels: assets.map((asset) => capitalize(asset.id)),
        datasets: [
            {
                label: "$",
                data: assets.map((asset) => asset.growPercent),
                backgroundColor: [
                    "rgba(255, 99, 132, 1)",
                    "rgba(54, 162, 235, 1)",
                    "rgba(255, 206, 86, 1)",
                    "rgba(75, 192, 192, 1)",
                    "rgba(153, 102, 255, 1)",
                    "rgba(255, 159, 64, 1)",
                ],
            },
        ],
    };
    return (
        <div
            style={{
                display: "flex",
                marginBottom: "1rem",
                justifyContent: "center",
                height: '400px',
                width: '400px'
            }}
        >
            <Pie data={data} />
        </div>
    );
};

export default PortfolioChart;
