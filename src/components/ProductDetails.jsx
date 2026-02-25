import { useState } from 'react';

export default function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  const handleCalculate = () => {
    if (productName && quantity !== '' && unitPrice !== '') {
      onCalculate({ productName, quantity: Number(quantity), unitPrice: Number(unitPrice) });
    }
  };

  const handleReset = () => {
    setProductName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <div>
      <h3>Product Details</h3>
      <label>
        Product Name:
        <input
          type="text"
          value={productName}
          onChange={e => setProductName(e.target.value)}
        />
      </label>
      <br />
      <label>
        Quantity:
        <input
          type="number"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
        />
      </label>
      <br />
      <label>
        Unit Price:
        <input
          type="number"
          value={unitPrice}
          onChange={e => setUnitPrice(e.target.value)}
        />
      </label>
      <br />
      <button onClick={handleCalculate}>Calculate</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
