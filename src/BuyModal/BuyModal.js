import React, { useState, useEffect } from "react";
import './BuyModal.css'

const BuyModal = ({ isOpen, onClose, coinName, coinPrice,currentUser,setCurrentUser }) => {

    const [coinAmount, setCoinAmount] = useState("");
    const [cost, setCost] = useState("")
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (coinAmount && !isNaN(coinAmount) && coinAmount > 0) {
            setCost((coinAmount * coinPrice).toFixed(2));
        } else {
            setCost(0);
        }

    }, [coinAmount, coinPrice]);

    useEffect(() => {
        if (!isOpen) {
            setCoinAmount("");
            setCost("");
            setError("");
            setSuccess("");
        }
    }, [isOpen]);

    const handleBuying = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const loggedIn = JSON.parse(localStorage.getItem("loggedInUser"));

        if (!loggedIn) {
            setError("You must log in first.");
            return;
        }

        const costNum = parseFloat(cost);
        const amountNum = parseFloat(coinAmount);

        if (!amountNum || amountNum <= 0) {
            setError("Enter a valid amount.");
            return;
        }

        if (loggedIn.balance < costNum) {
            setError("Not enough balance in wallet.");
            return;
        }

        
        loggedIn.balance = parseFloat((loggedIn.balance - costNum).toFixed(2));

        
        const existing = loggedIn.portfolio.find(c => c.name === coinName);
        if (existing) {
            existing.amount = parseFloat((existing.amount + amountNum).toFixed(4));
        } else {
            loggedIn.portfolio.push({ name: coinName, amount: amountNum });
        }

        
        const idx = users.findIndex(u => u.gmail === loggedIn.gmail);
        if (idx !== -1) users[idx] = loggedIn;

        
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("loggedInUser", JSON.stringify(loggedIn));

        
        if (setCurrentUser) setCurrentUser(loggedIn);

        setSuccess(`You bought ${amountNum} ${coinName} for $${costNum}.`);
        setError("");
        setTimeout(() => {
            onClose();
            window.location.reload();
        }, 1000);
    };

    if (!isOpen) return null;
    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div className="modal-content" onMouseDown={(e) => e.stopPropagation()}>
                <h3>Buy {coinName}</h3>
                <form onSubmit={handleBuying}>
                    <label>
                        Enter The Amount Of {coinName} You Want
                        <input type="number" value={coinAmount} onChange={(e) => setCoinAmount(e.target.value)} required min="0" step="any" />
                    </label>

                    <div className="coin-cost">
                        Estimated Cost: <strong>${cost}</strong>
                    </div>

                    {error && <div className="form-error">{error}</div>}
                    {success && <div className="form-success">{success}</div>}

                    <div className="modal-actions">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary">Buy</button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default BuyModal;