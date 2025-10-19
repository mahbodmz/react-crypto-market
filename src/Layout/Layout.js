import React, { useState, useEffect } from "react";
import Header from "../Header/Header";
import ShoppingCart from "../ShoppingCart/ShoppingCart";
import Wallet from "../Wallet/Wallet";
import WalletModal from "../WalletModal/WalletModal";
import { Outlet } from "react-router-dom";
import "./Layout.css";
import ShoppingCartModal from "../ShoppingCartModal/ShoppingCartModal";

const Layout = ({coins}) => {
    const [currentUser, setCurrentUser] = useState(() => {
        const saved = localStorage.getItem("loggedInUser");
        return saved ? JSON.parse(saved) : null;
    });
    const [isWalletOpen, setIsWalletOpen] = useState(false);

    useEffect(() => {
        const onStorage = () => {
            const saved = localStorage.getItem("loggedInUser");
            setCurrentUser(saved ? JSON.parse(saved) : null);
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const openWallet = () => {

        if (!currentUser) {
            alert("Log in first!");
            return;
        }
        setIsWalletOpen(true);
    };
    const closeWallet = () => setIsWalletOpen(false);

    const handleDeposit = (amount) => {
        if (!currentUser) return;
        
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const idx = users.findIndex(u => u.gmail === currentUser.gmail);
        if (idx === -1) return;

        users[idx].balance = Number((users[idx].balance + amount).toFixed(2));
        localStorage.setItem("users", JSON.stringify(users));
        
        localStorage.setItem("loggedInUser", JSON.stringify(users[idx]));
        
        setCurrentUser(users[idx]);
        closeWallet();
    };

    const [isCartOpen,setIsCartOpen]=useState(false);

    const openCart=()=>{
        if (!currentUser) {
            alert("Log in first!");
            return;
        }
        setIsCartOpen(true);
    }

    const closeCart=()=>setIsCartOpen(false);

    return (
        <>
            <Header />
            <div className="top-bar">
                <Wallet user={currentUser} onOpen={openWallet} />
                <ShoppingCart user={currentUser} onOpen={openCart}/>
            </div>
            <Outlet context={{ currentUser, setCurrentUser }} /> { }

            <WalletModal
                isOpen={isWalletOpen}
                onClose={closeWallet}
                onDeposit={handleDeposit}
            />

            <ShoppingCartModal
                isOpen={isCartOpen}
                onClose={closeCart}
                coins={coins}
            />
        </>
    );
};

export default Layout;
