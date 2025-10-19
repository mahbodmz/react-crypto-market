import React, { useState, useEffect } from "react";
import './Footer.css'
import Pagination from "../Pagination/Pagination";
import SignUp from "../SignUp/SignUp";
import SignUpModal from "../SignUpModal/SignUpModal";
import Login from "../Login/Login";
import LogInModal from "../LogInModal/LogInModal";
const Footer = ({ pageCounts, currentPage, onPageChange }) => {

    const [isSignUpOpen, setIsSignUpOpen] = useState(false);

    const[isLogInOpen,setIsLogInOpen]=useState(false);

    const openSignUp = () => setIsSignUpOpen(true);
    const closeSignUp = () => setIsSignUpOpen(false);

    const openLogIn=()=>setIsLogInOpen(true);
    const closeLogIn=()=>setIsLogInOpen(false);

    return (
        <>
            <div className="footer-container">
                <div className="pagination-wrapper">
                    <Pagination
                        pageCounts={pageCounts}
                        activePageNumber={currentPage}
                        onPageChange={onPageChange}
                    />
                </div>

                

                <div className="signup-wrapper">
                    <SignUp onOpen={openSignUp} />
                </div>
                
                <div className="login-wrapper">
                    <Login onOpen={openLogIn}/>
                </div>
                

            </div>

            <SignUpModal
                isOpen={isSignUpOpen}
                onClose={closeSignUp}
            />

            <LogInModal 
                isOpen={isLogInOpen}
                onClose={closeLogIn}
            />
        </>

    );
};

export default Footer;