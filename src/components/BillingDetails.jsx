import { useEffect } from 'react';

export default function BillingDetails({ info }) {
  useEffect(() => {
    
  }, []);

  if (!info) return null;

  return (
    <div>
      <h3>Billing Details</h3>
      <p>Product Name: {info.productName}</p>
      <p>Quantity: {info.quantity}</p>
      <p>Unit Price: ₱{info.unitPrice.toFixed(2)}</p>
      <p>Total: ₱{info.total.toFixed(2)}</p>
    </div>
  );
}
