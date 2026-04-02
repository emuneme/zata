import React from 'react';
import { motion } from 'framer-motion';
import './Navbar.css'; // Assuming you have a CSS file for styling

const Navbar = (props) => {
    return (
        <motion.nav className='navbar' initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <div className='navbar-container'>
                <ul className='navbar-links'>
                    {props.links.map((link, index) => (
                        <motion.li key={link.text} whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
                            <a className='navbar-link' href={link.url}>
                                {link.text}
                                <span className='underline'></span>
                            </a>
                        </motion.li>
                    ))}
                </ul>
                <div className='mobile-menu'>
                    {/* Mobile Menu Button */}
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
