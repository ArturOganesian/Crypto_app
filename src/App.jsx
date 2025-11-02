import { useContext } from "react";
import { CryptoContextProvider } from "./context/crypto-context";
import CryptoContext from "./context/crypto-context";

import { Layout, Spin } from "antd";
import AppHeader from "./components/layout/AppHeader";
import AppSider from "./components/layout/AppSider";
import AppContent from "./components/layout/AppContent";

export default function App() {
    const { isLoading,assets } = useContext(CryptoContext);


    if (isLoading) {
        return <Spin fullscreen />;
    }
    return (

            <Layout>
                <AppHeader />
                <Layout>
                    <AppSider />
                    <AppContent />
                </Layout>
            </Layout>
    );
}
