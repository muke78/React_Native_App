import { Data } from "@/services/api";
import { createContext } from "react";

export interface ArchiveProductsType {
    loadingHome: boolean
    loadingDetail: boolean
    listProducts: Data[]
    filteredProducts: Data[]
    product: Data | null
    search: string
    fakeStoreListProductsById: (productId?: number) => Promise<void>
    setSearch: React.Dispatch<React.SetStateAction<string>>
}

export const ProductContext = createContext<ArchiveProductsType | null>(null);