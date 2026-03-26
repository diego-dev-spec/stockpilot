import { useState } from 'react';
import { stockMovements as initialStockMovements } from '../../../mocks/data/stockMovements';
import type { StockMovement } from '../types/StockMovement';
import type { Product } from '../../products/types/Product';
import { addMovement } from '../services/stockMovements.service';

export function useStockMovements(
  onMovementApplied: (movement: StockMovement) => void,
  products: Product[]
) {
  const [, setStockMovements] = useState<StockMovement[]>(initialStockMovements);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleAddMovement = (newMovement: StockMovement) => {
    setStockMovements((prev) => addMovement(prev, newMovement));
    onMovementApplied(newMovement);
  };

  const handleOpenMovementForm = (productId: string) => setSelectedProductId(productId);
  const handleCloseMovementForm = () => setSelectedProductId(null);

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) ?? null
    : null;

  return {
    handleAddMovement,
    selectedProduct,
    handleOpenMovementForm,
    handleCloseMovementForm,
  };
}
