import React from "react";
import "./ShoppingCart.css"
import { MdShoppingCart } from "react-icons/md";
const ShoppingCart = ({ user, onOpen }) => {

    const coinCount = user?.portfolio ? user.portfolio.length : 0;

    

    if (!user) {
        return (
            <div className="shopping-cart" onClick={onOpen} role="button" >
                <h4>Log in first!</h4>
                <MdShoppingCart className="cart-icon" size={25} />
            </div>
        );
    }

    return (
        <div className="shopping-cart" onClick={onOpen} role="button" >
            <h4>{coinCount}</h4>
            <MdShoppingCart className="cart-icon" size={25} />
        </div>
    );
}

export default ShoppingCart;