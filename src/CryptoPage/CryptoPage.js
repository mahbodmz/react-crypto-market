import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CryptoPage.css"
import BuyModal from "../BuyModal/BuyModal";
import { useOutletContext } from "react-router-dom";

const CryptoPage = ({ coins }) => {
    const [isBuyOpen, setIsBuyOpen] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();
    const coin = coins.find((c) => c.id === id)
    const { currentUser, setCurrentUser } = useOutletContext();

    useEffect(() => {
        document.body.style.overflowY = "auto";


        return () => {
            document.body.style.overflowY = "hidden";
        };
    }, []);

    if (!coin) return <div className="error-message">Coin not found</div>;

    const openBuy = () => setIsBuyOpen(true);
    const closeBuy = () => setIsBuyOpen(false);
    const isPositive = coin.price_change_percentage_24h >= 0;

    return (
        <>
            <div className="crypto-page">

                <button className="back-button" onClick={() => navigate(-1)}>
                    ← Back to Market
                </button>


                <h1>{coin.name} ({coin.symbol.toUpperCase()})</h1>
                <img src={coin.image} alt={coin.name} />


                <div className="coin-stats">
                    <div className="stat-card">
                        <div className="stat-label">Current Price</div>
                        <div className="stat-value">${coin.current_price.toLocaleString()}</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-label">Market Cap</div>
                        <div className="stat-value">${coin.market_cap.toLocaleString()}</div>
                        <div className="stat-label">Rank: #{coin.market_cap_rank}</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-label">24h Change</div>
                        <div className="stat-value">
                            <span className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
                                {isPositive ? '↗' : '↘'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                            </span>
                        </div>
                        <div className="stat-label">
                            ${Math.abs(coin.price_change_24h).toLocaleString()}
                        </div>
                    </div>
                </div>


                <div className="additional-info">
                    <h2>Additional Information</h2>
                    <div className="info-grid">
                        <div className="info-item">
                            <span className="info-label">24h High:</span>
                            <span className="info-value">${coin.high_24h?.toLocaleString() || 'N/A'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">24h Low:</span>
                            <span className="info-value">${coin.low_24h?.toLocaleString() || 'N/A'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Total Volume:</span>
                            <span className="info-value">${coin.total_volume?.toLocaleString() || 'N/A'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Circulating Supply:</span>
                            <span className="info-value">{coin.circulating_supply?.toLocaleString() || 'N/A'} {coin.symbol.toUpperCase()}</span>
                        </div>
                    </div>
                </div>


                <button className="buy-button" onClick={openBuy}>
                    Buy {coin.symbol.toUpperCase()}
                </button>
            </div>

            <BuyModal
                isOpen={isBuyOpen}
                onClose={closeBuy}
                coinName={coin.name}
                coinPrice={coin.current_price}
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
            />
        </>
    );
};

export default CryptoPage;