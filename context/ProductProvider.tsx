// ProductProvider.tsx
import { useProducts } from "@/hooks/useProducts";
import React from 'react';
import { ProductContext } from './ProductContext';

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
    // Supongamos que useProducts devuelve { loading, listProducts }
    const productsData = useProducts();

    return (
        <ProductContext.Provider value={productsData}>
            {children}
        </ProductContext.Provider>
    );
};