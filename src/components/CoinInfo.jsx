import { Flex, Typography } from "antd";

const CoinInfo = ({ coin }) => {
    return (
        <Flex align="center">
            <img src={coin.icon} alt={coin.name} style={{ marginRight: 10 }} />
            <Typography.Title level={2} style={{ margin: 0 }}>
                ({coin.symbol}){coin.name}
            </Typography.Title>
        </Flex>
    );
};

export default CoinInfo;
