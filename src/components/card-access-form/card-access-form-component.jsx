import React, { useEffect, useState } from 'react'
import ButtonAccessComponent from '../button-access/button-access-component'
import './css/card-access-form-style.css'
import FormLoginComponent from '../form-login/form-login-component';
import LoginAccessPage from '../../pages/login-access/access-page';
import FormSignUpComponent from '../form-signUp/form-signUp-component';

export default function CardAccessFormComponent() {
    const [selected, setSelected] = useState("login");

    useEffect(() => {
        console.log(`Tipo: ${selected}`);
    }, [selected]);
    return (
        <div className='div-container-card-form-component'>
            <div className="div-container-buttons">
                <ButtonAccessComponent 
                    label="Login" 
                    onClick={() => setSelected("login")} 
                    selected={selected === "login"}
                />
                <div className="line" />
                <ButtonAccessComponent 
                    label="Sign Up" 
                    onClick={() => setSelected("signup")} 
                    selected={selected === "signup"}
                />
            </div>
            <FormLoginComponent selected={selected}/>
            <FormSignUpComponent selected={selected}/>
        </div>
    );
}
