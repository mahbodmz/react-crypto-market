import React, { useEffect, useState } from "react";
import './CryptoMenu.css'

import Footer from "../Footer/Footer";
import { Link } from "react-router-dom";
const CryptoMenu = ({ coins }) => {

    const [pageCounts, setPageCounts] = useState(0)
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 3;
    const calculatePageCounts = () => {
        if (coins.length % 3 > 0) {
            return parseInt(coins.length / 3 + 1);
        }
        return parseInt(coins.length / 3);
    }

    useEffect(() => {
        setPageCounts(calculatePageCounts());
        setCurrentPage(1);
    }, [coins])

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    }

    const getCurrentPageCoins = () => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return coins.slice(startIndex, endIndex);
    }


    const getPriceChange = (coin) => {
        if (!coin.price_change_percentage_24h) return null;

        const isPositive = coin.price_change_percentage_24h >= 0;
        return (
            <span className={`crypto-change ${isPositive ? 'positive' : 'negative'}`}>
                {isPositive ? '↑' : '↓'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
            </span>
        );
    };

    return (
        <>
            <div className="crypto-menu">
                {getCurrentPageCoins().map((coin) => (
                    <Link to={`/coin/${coin.id}`} >
                        <div key={coin.id} className="crypto-card">
                            <div className="crypto-card-content">
                                <img
                                    src={coin.image}
                                    alt={coin.name}
                                    className="crypto-image"
                                />
                                <h3 className="crypto-name">{coin.name}</h3>
                                <span className="crypto-symbol">{coin.symbol}</span>
                                <p className="crypto-price">
                                    ${coin.current_price.toLocaleString()}
                                    {getPriceChange(coin)}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}

            </div>
            <Footer
                pageCounts={pageCounts}
                currentPage={currentPage}
                onPageChange={handlePageChange}
            />
        </>
    );
}

export default CryptoMenu;