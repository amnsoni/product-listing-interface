export default async function fetchProducts() {
    const API = 'https://api.freeapi.app/api/v1/public/randomproducts';
    try {
        const res = await fetch(API);
        if (!res.ok) {
            throw new Error("failed to fetch products");
        }
        const data = await res.json();
        return data?.data?.data;
    } catch (error) {
        console.error("Error fetching products: ", error);
        return [];
    }
}