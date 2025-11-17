import { useState, useRef } from 'react'
import './css/form-login-style.css';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { handleLoginUser } from '../../api/services/auth/authService';
import { Toast } from 'primereact/toast';

export default function FormLoginComponent({selected}) {
    const toast = useRef(null);
    const [form, setForm] = useState({
        Email: "",
        Password: ""
    });

    const login = async () => {
        const result = await handleLoginUser(form);

        if(result.status){
            toast.current.show({
                severity: "success",
                summary: "Sucesso",
                detail: "Login realizado!"
            });
        }else{
            toast.current.show({
                severity: "error",
                summary: "Erro",
                detail: result.message
            });
        }
    }
    return (
            <div className={selected === "login" ? 'div-container-form' : 'invisible'}>
                <Toast ref={toast} />
                <h1>Seja bem-vindo!</h1>
                <div className="div-component-input-form">
                    <label htmlFor="userEmail">E-mail</label>
                    <InputText 
                        id='userEmail' 
                        aria-describedby='userEmail-help' 
                        className='input' 
                        required 
                        type='email' 
                        placeholder='E-mail'
                        onChange={(e) => setForm({ ...form, Email: e.target.value})}/>
                    <small>
                        Escreva o seu e-mail cadastrado!
                    </small>
                </div>
                <div className="div-component-input-form">
                    <label htmlFor="userEmail">Senha</label>
                    <InputText
                        className="input"
                        required
                        type='password'
                        placeholder='Senha'
                        onChange={(e) => setForm({ ...form, Password: e.target.value})}
                    />
                </div>
                <hr />
                <Button label="Enviar" className='button' onClick={() => login()}/>
            </div>
    );
}
