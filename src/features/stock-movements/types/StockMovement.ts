export type StockMovementType = 'entry' | 'exit';

export interface StockMovement {
    id: string;
    productId: string;
    type: StockMovementType;
    quantity: number;
    date: string;
    note?: string;
}