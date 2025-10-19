import React, { useState, useEffect } from 'react';
import './App.css';

import { BrowserRouter, Route, Routes, } from 'react-router-dom'
import CryptoMenu from '../CryptoMenu/CryptoMenu';
import CryptoPage from '../CryptoPage/CryptoPage';
import Layout from '../Layout/Layout';
function App() {
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false',
          {
            headers: {
              'x-cg-demo-api-key': 'CG-ZcVikuYkUewYZooUVt3rjHVR',
            },
          }
        );
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        setCryptoData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCryptoData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout coins={cryptoData} />}>
            <Route path="/" element={<CryptoMenu coins={cryptoData} />}/>
            <Route path="/coin/:id" element={<CryptoPage coins={cryptoData} />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>

  );
}

export default App;
