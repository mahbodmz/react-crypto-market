import React from "react";
import './Wallet.css'
import { MdOutlineWallet } from "react-icons/md";

const Wallet = ({ user, onOpen }) => {
    if (!user) {
        return (
            <div className="wallet-container" role="button" title="Log in first">
                <MdOutlineWallet className="wallet-icon" size={25} />
                <h4 className="wallet-balance">Balance: Log in first!</h4>
            </div>
        );
    }

    return (
        <div className="wallet-container" onClick={onOpen} role="button" tabIndex={0}>
            <MdOutlineWallet className="wallet-icon" size={25} />
            <h4 className="wallet-balance">Balance: ${Number(user.balance || 0).toLocaleString()}</h4>
        </div>
    );
}

export default Wallet;