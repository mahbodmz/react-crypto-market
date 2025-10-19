import React, { useState } from "react";
import './SignUp.css'
import { FaUserPlus } from "react-icons/fa6";

const SignUp = ({onOpen}) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="sign-up"
            onClick={onOpen}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            role="button"
        >
            <h4>Sign Up</h4>
            <FaUserPlus
                className="signup-icon"
                size={25}
                style={{
                    transform: isHovered ? 'scale(1.2) rotate(5deg)' : 'scale(1) rotate(0deg)'
                }}
            />
        </div>
    );
}

export default SignUp;
