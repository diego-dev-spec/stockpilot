import { useState } from 'react';
import { stockMovements as initialStockMovements } from '../../../mocks/data/stockMovements';
import type { StockMovement } from '../types/StockMovement';
import { addMovement } from '../services/stockMovements.service';

export function useStockMovements(onMovementApplied: (movement: StockMovement) => void) {
  const [, setStockMovements] = useState<StockMovement[]>(initialStockMovements);

  const handleAddMovement = (newMovement: StockMovement) => {
    setStockMovements((prev) => addMovement(prev, newMovement));
    onMovementApplied(newMovement);
  };

  return {
    handleAddMovement,
  };
}
