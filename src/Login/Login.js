import React, { useState,useEffect } from "react";
import './Login.css'
import { FaCircleUser } from "react-icons/fa6";

const Login = ({onOpen}) => {
    const [isHovered, setIsHovered] = useState(false);
    const [loggedInUser, setLoggedInUser] = useState(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("loggedInUser"));
        if (user) setLoggedInUser(user);
    }, []);

    return (
        <div 
            className="log-in" 
            role="button"
            onClick={onOpen}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <h4>{loggedInUser ? loggedInUser.name : "Login"}</h4>
            <FaCircleUser 
                className="login-icon" 
                size={25}
                style={{
                    transform: isHovered ? 'scale(1.2)' : 'scale(1)'
                }}
            />
        </div>
    );
};

export default Login;