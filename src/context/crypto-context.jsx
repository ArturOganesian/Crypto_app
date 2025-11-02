import { useEffect, useState, createContext } from "react";
import { fakeFetchAssets, fakeFetchCrypto } from "../components/layout/api";
import { percentDiffernce } from "../utils";

const CryptoContext = createContext({
    assets: [],
    crypto: [],
    loading: false,
});

export function CryptoContextProvider({ children }) {
    const [isLoading, setIsLoading] = useState(false);
    const [crypto, setCrypto] = useState([]);
    const [assets, setAssets] = useState([]);

    function mapAssets(assets, result) {
        return assets.map((asset) => {
            const coin = result.find((c) => c.id === asset.id);

            return {
                grow: asset.price < coin.price,
                growPercent: percentDiffernce(asset.price, coin.price),
                totalAmount: asset.amount * coin.price,
                totalProfit:
                    asset.amount * coin.price - asset.amount - asset.price,
                ...asset,
            };
        });
    }
    useEffect(() => {
        async function preload() {
            setIsLoading(true);
            const { result } = await fakeFetchCrypto();
            const crpytoAssets = await fakeFetchAssets();
            setAssets(mapAssets(crpytoAssets, result));
            setCrypto(result);
            setIsLoading(false);
        }
        preload();
    }, []);

    function addAsset(newAsset) {
        setAssets((prev) => mapAssets([...prev, newAsset], crypto));
    }
    return (
        <CryptoContext.Provider value={{ isLoading, crypto, assets, addAsset }}>
            {children}
        </CryptoContext.Provider>
    );
}

export default CryptoContext;
