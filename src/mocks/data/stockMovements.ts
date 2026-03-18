import type { StockMovement } from '../../features/stock-movements/types/StockMovement';

export const stockMovements: StockMovement[] = [
    {
        id: '1',
        productId: '1',
        type: 'entry',
        quantity: 20,
        date: new Date().toISOString(),
        note: 'Ingreso inicial de mercadería',
    },
    {
        id: '2',
        productId: '1',
        type: 'exit',
        quantity: 8,
        date: new Date().toISOString(),
        note: 'Venta mostrador',
    },
    {
        id: '3',
        productId: '2',
        type: 'exit',
        quantity: 2,
        date: new Date().toISOString(),
        note: 'Venta online',
    },
];
