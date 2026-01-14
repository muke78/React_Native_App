const API_URL = "https://fakestoreapi.com/products"

export interface Data {
    id: number;
    title: string;
    price: number;
    description: string;
    category: Category;
    image: string;
    rating: Rating;
}

export enum Category {
    Electronics = "electronics",
    Jewelery = "jewelery",
    MenSClothing = "men's clothing",
    WomenSClothing = "women's clothing",
}

export interface Rating {
    rate: number;
    count: number;
}

export const APIListProducts = async (): Promise<Data[]> => {
    const res = await fetch(API_URL);
    if (!res.ok) {
        throw new Error("Error fetching products");
    }
    return res.json();
};


export const APIListProductsById = async (productId: number): Promise<Data> => {
    const res = await fetch(`${API_URL}/${productId}`);
    if (!res.ok) {
        throw new Error("Error fetching products");
    }
    return res.json();
};
