import React, { useContext } from "react";
import { Table } from "antd";
import CryptoContext from "../context/crypto-context";
import { capitalize } from "../utils";

const columns = [
    {
        title: "Name",
        dataIndex: "name",
        showSorterTooltip: { target: "full-header" },
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ["descend"],
    },
    {
        title: "Price $",
        dataIndex: "price",
        defaultSortOrder: "descend",
        sorter: (a, b) => a.price - b.price,
    },
    {
        title: "Amount",
        dataIndex: "amount",
            defaultSortOrder: "descend",
        sorter: (a, b) => a.amount - b.amount,
    },
];

const AssetTable = () => {
    const { crypto, assets } = useContext(CryptoContext);
    const data = assets.map((asset) => {
        return {
            key: asset.id,
            name: capitalize(asset.id),
            price: asset.price,
            amount: asset.amount,
        };
    });
    return (
        <Table
            columns={columns}
            pagination={false}
            dataSource={data}
            showSorterTooltip={{ target: "sorter-icon" }}
        />
    );
};

export default AssetTable;
