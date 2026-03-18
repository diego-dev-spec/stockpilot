import { useState } from 'react';
import type { StockMovement, StockMovementType } from '../../types/StockMovement';
import './StockMovementForm.scss';

interface StockMovementFormProps {
  productId: string;
  productName: string;
  currentStock: number;
  onAddMovement: (movement: StockMovement) => void;
  onClose: () => void;
}

export const StockMovementForm = ({
  productId,
  productName,
  currentStock,
  onAddMovement,
  onClose,
}: StockMovementFormProps) => {
  const [type, setType] = useState<StockMovementType>('entry');
  const [quantity, setQuantity] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const parsedQuantity = Number(quantity);

    if (type === 'exit' && parsedQuantity > currentStock) {
      setError(`Stock insuficiente. Stock actual: ${currentStock}`);
      return;
    }

    const newMovement: StockMovement = {
      id: crypto.randomUUID(),
      productId,
      type,
      quantity: parsedQuantity,
      date: new Date(date).toISOString(),
      note: note.trim() || undefined,
    };

    onAddMovement(newMovement);
    onClose();
  };

  return (
    <div className="movement-form-overlay">
      <div className="movement-form-modal">
        <div className="movement-form-modal__header">
          <h2>Registrar movimiento</h2>
          <button type="button" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <p className="movement-form-modal__product">
          Producto: <strong>{productName}</strong> — Stock actual: <strong>{currentStock}</strong>
        </p>

        <form className="movement-form" onSubmit={handleSubmit}>
          <div className="movement-form__field">
            <label htmlFor="type">Tipo</label>
            <select
              id="type"
              value={type}
              onChange={(event) => setType(event.target.value as StockMovementType)}
            >
              <option value="entry">Entrada</option>
              <option value="exit">Salida</option>
            </select>
          </div>

          <div className="movement-form__field">
            <label htmlFor="quantity">Cantidad</label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              required
            />
          </div>

          <div className="movement-form__field">
            <label htmlFor="date">Fecha</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="movement-form__field">
            <label htmlFor="note">Nota</label>
            <input
              id="note"
              type="text"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>

          {error && <p className="movement-form__error">{error}</p>}

          <div className="movement-form__actions">
            <button type="button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit">Guardar movimiento</button>
          </div>
        </form>
      </div>
    </div>
  );
};
