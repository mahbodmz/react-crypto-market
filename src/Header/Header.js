import React, { useEffect } from "react";
import './Header.css'


const Header = () => {
    useEffect(() => {
        
        const particlesContainer = document.querySelector('.particles');
        if (particlesContainer) {
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.animationDelay = `${Math.random() * 5}s`;
                particlesContainer.appendChild(particle);
            }
        }
    }, []);

    return (
        <>
            <div className="particles"></div>
            <header className="HeaderBox" role="banner">
                <h1 className="Header">Welcome To The Crypto Latest Changes</h1>
            </header>
        </>
    );
}

export default Header;