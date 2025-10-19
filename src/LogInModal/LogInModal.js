import React, { useState, useEffect } from "react";

import "./LogInModal.css"

const LogInModal = ({ isOpen, onClose }) => {

    const [name, setName] = useState("");
    const [gmail, setGmail] = useState("");
    const [passWord, setPassWord] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
        setIsLoggedIn(!!loggedUser);
        if (!isOpen) {
            setName(""); setGmail(""); setPassWord(""); setError(""); setSuccess("");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleLogin = (e) => {
        e.preventDefault();


        const users = JSON.parse(localStorage.getItem("users")) || [];


        const foundUser = users.find(
            (user) =>
                user.name === name &&
                user.gmail === gmail &&
                user.passWord === passWord
        );

        if (!foundUser) {
            setError("Invalid credentials. Please check your info.");
            setSuccess("");
            return;
        }


        localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

        setError("");
        setSuccess(`Welcome back, ${foundUser.name}!`);

        setTimeout(() => {
            onClose();
            
        }, 1000);
    };

    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        setIsLoggedIn(false);
        setSuccess("");
        setError("");
        onClose();
        window.location.reload();
    };

    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div className="modal-content" onMouseDown={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>
                <h3>{isLoggedIn ? "Account" : "Login"}</h3>

                {!isLoggedIn ? (
                    <form onSubmit={handleLogin}>
                        <label>
                            Full Name
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                        </label>
                        <label>
                            Your Gmail
                            <input type="email" value={gmail} onChange={(e) => setGmail(e.target.value)} required />
                        </label>
                        <label>
                            Your Password
                            <input type="password" value={passWord} onChange={(e) => setPassWord(e.target.value)} required />
                        </label>

                        {error && <div className="form-error">{error}</div>}
                        {success && <div className="form-success">{success}</div>}

                        <div className="modal-actions">
                            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                            <button type="submit" className="btn-primary">Confirm</button>
                        </div>
                    </form>
                ) : (
                    <div className="logged-in-section">
                        <p className="logged-in-text">You are logged in.</p>
                    </div>
                )}

                {isLoggedIn && (
                    <div className="logout-action" onClick={handleLogout} role="button" tabIndex={0}>
                        Log Out
                    </div>
                )}
            </div>
        </div>
    );
};

export default LogInModal;

