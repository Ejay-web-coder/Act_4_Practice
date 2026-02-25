import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import PriceChecker from './components/PriceChecker';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* layout route with navigation links + outlet */}
        <Route path="/" element={<Navigation />}> 
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
