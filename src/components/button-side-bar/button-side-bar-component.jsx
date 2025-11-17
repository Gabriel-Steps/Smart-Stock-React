import React from 'react'
import './css/button-side-bar-style.css';
import { useNavigate } from 'react-router-dom';

export default function ButtonSideBarComponent({label, icon, route}) {
    const navigate = useNavigate();
    return (
        <div className="div-container-button-side-bar-component">
            <button className='button-side-bar' onClick={() => navigate(route)}>
                {icon}
                {label}
            </button>
        </div>
    );
}
