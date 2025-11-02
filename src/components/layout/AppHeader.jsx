import { Select, Space, Button, Layout, Modal, Drawer } from "antd";
import { useContext, useEffect, useState } from "react";
import CryptoContext from "../../context/crypto-context";
import { capitalize } from "../../utils";
import CryptoIinfoModal from "../CryptoIinfoModal";
import AddAssetForm from "../AddAssetForm";

const headerStyle = {
    width: "100%",
    textAlign: "center",
    height: 60,
    padding: "1rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
};
const AppHeader = () => {
    const { assets, crypto } = useContext(CryptoContext);
    const [select, setSelect] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [singleCoin, setSingleCoin] = useState([]);
    const [drawer, setDrawer] = useState(false);

    const handleSelect = (value) => {
        setSingleCoin(crypto.find((item) => item.id === value));
        setIsModalOpen(true);
    };

    useEffect(() => {
        function keypress(event) {
            if (event.key === "/") {
                setSelect((prev) => !prev);
            }
        }
        document.addEventListener("keypress", keypress);

        return () => {
            document.removeEventListener("keypress", keypress);
        };
    }, []);

    const customOptions = crypto.map((item) => {
        return {
            label: capitalize(item.id),
            value: item.id,
            emoji: item.icon,
        };
    });

  
    const handleOk = () => {
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <Layout.Header style={headerStyle}>
            <Select
                open={select}
                style={{ width: "15.625rem" }}
                onClick={() =>
                    setSelect((prev) => {
                        return !prev;
                    })
                }
                value="press / to open"
                options={customOptions}
                onSelect={handleSelect}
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

            <Button type="primary" onClick={() => setDrawer(true)}>Add Asset</Button>

            <Modal
                title="Basic Modal"
                closable={{ "aria-label": "Custom Close Button" }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <CryptoIinfoModal coin={singleCoin} />
            </Modal>

            <Drawer
            destroyOnHidden
               width='600'
                title="Basic Drawer"
                closable={{ "aria-label": "Close Button" }}
                onClose={() => setDrawer(false)}
                open={drawer}
            >
                <AddAssetForm  onClose={() => setDrawer(false)}/>
            </Drawer>
        </Layout.Header>
    );
};

export default AppHeader;
