import React from "react";

import './ShoppingCartModal.css'

const ShoppingCartModal = ({ isOpen, onClose, coins = [] }) => {
    if (!isOpen) return null;

    const loggedIn = JSON.parse(localStorage.getItem("loggedInUser"));
    const portfolio = loggedIn?.portfolio || [];
    const totalCoins = portfolio.reduce((total, coin) => total + parseFloat(coin.amount || 0), 0);

    const getCoinImage = (coinName) => {
        const foundCoin = coins.find(coin =>
            coin.name.toLowerCase() === coinName.toLowerCase() ||
            coin.id.toLowerCase() === coinName.toLowerCase()
        );
        return foundCoin?.image || '';
    };

    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div className="modal-content" onMouseDown={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>
                <h3>Shopping Cart</h3>

                {portfolio.length === 0 ? (
                    <p className="empty-cart">No coins purchased yet.</p>
                ) : (
                    <>
                        <ul className="cart-list">
                            {portfolio.map((coin, index) => {
                                const coinImage = getCoinImage(coin.name);
                                return (
                                    <li key={index} className="cart-item">
                                        <div className="coin-info">
                                            {coinImage && (
                                                <img
                                                    src={coinImage}
                                                    alt={coin.name}
                                                    className="coin-icon"
                                                />
                                            )}
                                            <span className="coin-name">{coin.name}</span>
                                        </div>
                                        <span className="coin-amount">{parseFloat(coin.amount).toFixed(4)}</span>
                                    </li>
                                );
                            })}
                        </ul>

                        
                        <div className="portfolio-summary">
                            <p>Total Coins: {totalCoins.toFixed(4)}</p>
                            <p>Different Assets: {portfolio.length}</p>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}

export default ShoppingCartModal;