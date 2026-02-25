import { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

export default function PriceChecker() {
  const [billingInfo, setBillingInfo] = useState(null);

  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  function handleCalculate(data) {
    const total = data.quantity * data.unitPrice;
    setBillingInfo({ ...data, total });
  }

  function handleReset() {
    setBillingInfo(null);
  }

  return (
    <div>
      <h2>Price Checker</h2>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
      {billingInfo && <BillingDetails info={billingInfo} />}
    </div>
  );
}
