import { APIListProducts, APIListProductsById, Data } from "@/services/api";
import { useEffect, useState } from "react";

export const useProducts = () => {
    const [listProducts, setListProducts] = useState<Data[]>([]);
    const [loadingHome, setLoadingHome] = useState(false);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [product, setProduct] = useState<Data | null>(null);
    const [search, setSearch] = useState<string>("");

    const filteredProducts = listProducts.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    const fakeStoreListProducts = async () => {
        try {
            setLoadingHome(true);
            const res = await APIListProducts();
            setListProducts(res);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingHome(false);
        }
    };

    const fakeStoreListProductsById = async (productId?: number) => {
        try {
            setLoadingDetail(true)
            if (productId === undefined) return;
            const res = await APIListProductsById(productId)
            setProduct(res);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingDetail(false);
        }
    };

    useEffect(() => {
        fakeStoreListProducts();
    }, []);

    return {
        loadingHome, loadingDetail, listProducts, filteredProducts, product, search, fakeStoreListProductsById, setSearch
    }

}