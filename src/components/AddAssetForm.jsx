import React, { useState, useContext, useRef } from "react";
import {
    Select,
    Space,
    Typography,
    Flex,
    Divider,
    Form,
    Input,
    InputNumber,
    Checkbox,
    Button,
    DatePicker,
    Result,
} from "antd";
import CryptoContext from "../context/crypto-context";
import { capitalize } from "../utils";
import CoinInfo from "./CoinInfo";

const validateMessages = {
    required: "'${label}' is required!",
    types: {
        number: "${label} is not valid number",
    },
    number: {
        range: "${label} must be in the range ${min} and ${max}",
    },
};

const AddAssetForm = ({ onClose }) => {
    const [coin, setCoin] = useState(null);
    const { crypto, addAsset } = useContext(CryptoContext);
    const [form] = Form.useForm();
    const [result, setResult] = useState(false);
    const assetRef = useRef();

    const customOptions = crypto.map((item) => {
        return {
            label: capitalize(item.id),
            value: item.id,
            emoji: item.icon,
        };
    });

    function onFinish(values) {
        const newAsset = {
            id: coin.id,
            amount: values.amount,
            price: values.price,
            date: values.date?.$d || new Date(),
        };

        assetRef.current = newAsset;
        addAsset(newAsset);
        setResult(true);
    }
    function handleAmountChange(value) {
        const price = form.getFieldValue("price");
        form.setFieldsValue({
            total: Number(value * price).toFixed(2),
        });
    }
    function handlePriceChange(value) {
        const amount = form.getFieldValue("amount");
        form.setFieldsValue({
            total: Number(amount * value).toFixed(2),
        });
    }

    if (result) {
        return (
            <Result
                status="success"
                title="New Asset Added"
                subTitle={`Added ${assetRef.current.amount} of ${coin.name} by ${assetRef.current.price}$`}
                extra={[
                    <Button type="primary" key="console" onClick={onClose}>
                        Close
                    </Button>,
                    <Button key="buy">Buy Again</Button>,
                ]}
            />
        );
    }

    if (!coin) {
        return (
            <Select
                style={{ width: "100%" }}
                placeholder="Select Coin"
                options={customOptions}
                onSelect={(value) =>
                    setCoin(crypto.find((c) => c.id === value))
                }
                optionRender={(option) => (
                    <Space>
                        <img
                            src={`${option.data.emoji}`}
                            alt={option.label}
                            width="25px"
                        />
                        {option.label}
                    </Space>
                )}
            />
        );
    }

    return (
        <Form
            form={form}
            name="basic"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 10 }}
            style={{ maxWidth: 600 }}
            initialValues={{
                price: +coin.price.toFixed(2),
                total: coin.price,
            }}
            onFinish={onFinish}
            validateMessages={validateMessages}
        >
            <CoinInfo coin={coin} />
            <Divider />

            <Form.Item
                label="Amount"
                name="amount"
                rules={[
                    {
                        required: true,
                        type: "number",
                        min: 0,
                    },
                ]}
            >
                <InputNumber
                    placeholder="Enter coin amoit"
                    style={{ width: "100%" }}
                    onChange={handleAmountChange}
                />
            </Form.Item>

            <Form.Item label="Price" name="price">
                <InputNumber
                    onChange={handlePriceChange}
                    style={{ width: "100%" }}
                />
            </Form.Item>

            <Form.Item label="Date & Time" name="date">
                <DatePicker showTime />
            </Form.Item>

            <Form.Item label="Total" name="total">
                <InputNumber disabled style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                    Add Asset
                </Button>
            </Form.Item>
        </Form>
    );
};

export default AddAssetForm;
