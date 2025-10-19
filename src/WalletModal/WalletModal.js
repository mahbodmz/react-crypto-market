import React, { useState, useEffect } from "react";
import "./WalletModal.css";

const WalletModal = ({ isOpen, onClose, onDeposit }) => {

    const [card, setCard] = useState("");
    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");


    useEffect(() => {
        if (!isOpen) {
            setCard(""); setAmount(""); setError("");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const num = parseFloat(amount);

        if (!card.trim() || card.replace(/\s/g, "").length < 12) return setError("Enter a valid card number");
        if (Number.isNaN(num) || num <= 0) return setError("Enter a valid amount");
        setError("");
        onDeposit(num);
    };

    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div className="modal-content" onMouseDown={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>
                <h3>Add Funds</h3>
                <form onSubmit={handleSubmit}>

                    <label>
                        Card number
                        <input value={card} onChange={(e) => setCard(e.target.value)} placeholder="1234 5678 9012 3456" />
                    </label>
                    <label>
                        Amount (USD)
                        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="50" />
                    </label>
                    {error && <div className="form-error">{error}</div>}
                    <div className="modal-actions">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary">Confirm</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default WalletModal;
