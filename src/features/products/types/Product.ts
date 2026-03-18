export interface Product {
    id: string;
    name: string;
    description?: string;
    sku?: string;
    category?: string;
    costPrice?: number;
    salePrice?: number;
    currentStock: number;
    minimumStock: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}