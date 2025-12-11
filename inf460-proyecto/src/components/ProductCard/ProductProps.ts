export interface ProductProps {
    id: number; 
    name: string;
    price: string;
    priceUSD: number; 
    code: string;
    imageUrl: string;
    isNew?: boolean; 
    isFeatured?: boolean;
    isSoldOut?: boolean;
}