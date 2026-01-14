import { useContext } from "react";
import { ProductContext } from "./ProductContext";

export const useProductsContext = () => {
    const ctx = useContext(ProductContext);

    if (!ctx) {
        throw new Error("useProductContext must be used inside ProductProvider");
    }
    return ctx;
};