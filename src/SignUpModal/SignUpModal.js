import React, { useState, useEffect } from "react";

import './SignUpModal.css'

const SignUpModal = ({ isOpen, onClose }) => {
    const [name, setName] = useState("");
    const [gmail, setGmail] = useState("");
    const [passWord, setPassWord] = useState("");
    const [cardNum, setCardNum] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (!isOpen) {
            setName(""); setGmail(""); setPassWord(""); setCardNum(""); setError(""); setSuccess("");
        }
        
    }, [isOpen]);

    if (!isOpen) return null;



    const handleSubmit = (e) => {
        e.preventDefault();



        if (!name.trim()) {
            setError("Enter your full name");
            return;
        }

        if (!gmail.includes('@') || !gmail.includes('.')) {
            setError("Enter a valid Gmail address");
            return;
        }

        if (passWord.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        if (!/^\d{12,16}$/.test(cardNum.replace(/\s/g, ""))) {
            setError("Enter a valid card number (12-16 digits)");
            return;
        }

        setError("");

        const users = JSON.parse(localStorage.getItem("users")) || [];


        const existingUser = users.find(user => user.gmail === gmail);
        const existingCardNum = users.find(user => user.cardNum === cardNum);
        if (existingUser) {
            setError("This Gmail is already registered. Please use a different one.");
            return;
        }
        if (existingCardNum) {
            setError("This Card Number is already registered. Please use a different one.");
            return;
        }


        users.push({ name, gmail, passWord, cardNum, balance: 0, portfolio: [] });
        localStorage.setItem("users", JSON.stringify(users));


        setSuccess("Sign up successful!");


        setName("");
        setGmail("");
        setPassWord("");
        setCardNum("");
    };

    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div className="modal-content" onMouseDown={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>
                <h3>Sign Up</h3>
                <form onSubmit={handleSubmit}>
                    <label>
                        Full Name
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    </label>
                    <label>
                        Your Gmail
                        <input type="email" value={gmail} onChange={(e) => setGmail(e.target.value)} required />
                    </label>
                    <label>
                        Your PassWord
                        <input type="password" value={passWord} onChange={(e) => setPassWord(e.target.value)} required />
                    </label>
                    <label>
                        Card Number
                        <input type="text" value={cardNum} onChange={(e) => setCardNum(e.target.value)} required />
                    </label>

                    {error && <div className="form-error">{error}</div>}
                    {success && <div className="form-success">{success}</div>}

                    <div className="modal-actions">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary">Confirm</button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default SignUpModal;