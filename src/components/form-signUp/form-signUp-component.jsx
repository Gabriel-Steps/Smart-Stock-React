import { useState, useRef } from 'react'
import './css/form-signUp-style.css';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputMask } from 'primereact/inputmask';
import { handlePostImage } from '../../api/services/imageService/imageService';
import { handleRegisterUser } from '../../api/services/auth/authService';
import { Toast } from 'primereact/toast';


export default function FormSignUpComponent({selected}) {
    const toast = useRef(null);
    <Toast ref={toast} />
    const [form, setForm] = useState({
        Name: "",
        Email: "",
        Phone: "",
        ImageUrl: "",
        Password: ""
    });
    const [image, setImage] = useState(null);

    const register = async () => {
        const { status, dataImage } = await handlePostImage(image);
        if (status) {
            const formToSend = { ...form, imageUrl: dataImage };
            const { status: statusRegister } = await handleRegisterUser(formToSend);

            if (statusRegister) {
                toast.current.show({
                    severity: 'success',
                    summary: 'Sucesso!',
                    detail: 'Cadastro realizado com sucesso.',
                    life: 3000
                });
            } else {
                toast.current.show({
                    severity: 'error',
                    summary: 'Erro',
                    detail: 'Falha ao cadastrar.',
                    life: 3000
                });
            }
        } else {
            toast.current.show({
                severity: 'error',
                summary: 'Erro na imagem',
                detail: 'Falha ao enviar a imagem.',
                life: 3000
            });
        }
    };

    return (
        <div className={selected === "signup" ? 'div-container-form' : 'invisible'}>
            <h1>Seja bem-vindo!</h1>
            <div className="div-container-line-inputs">
                <div className="div-component-input-form">
                    <label htmlFor="userName">Nome Completo</label>
                    <InputText 
                        id='userName' 
                        className='input' 
                        required 
                        placeholder='Nome completo'
                        onChange={(e) => setForm({ ...form, Name: e.target.value})}/>
                </div>
                <div className="div-component-input-form">
                    <label htmlFor="userPhone">Telefone</label>
                    <InputMask 
                        id='userPhone' 
                        className='input' 
                        required
                        placeholder='(99) 9999-9999'
                        mask='(99) 9999-9999'
                        onChange={(e) => setForm({ ...form, Phone: e.target.value})}/>
                </div>
            </div>
            <div className="div-container-line-inputs">
                <div className="div-component-input-form">
                    <label htmlFor="userEmail">E-mail</label>
                    <InputText 
                        id='userEmail' 
                        className='input' 
                        required 
                        type='email' 
                        placeholder='E-mail'
                        onChange={(e) => setForm({ ...form, Email: e.target.value})}/>
                </div>
                <div className="div-component-input-form">
                    <label htmlFor="userPassword">Senha</label>
                    <InputText
                        id='userPassword'
                        className="input"
                        required
                        type='password'
                        placeholder='Senha'
                        onChange={(e) => setForm({ ...form, Password: e.target.value})}/>
                </div>
            </div>
            <input 
                type="file"
                accept="image/png, image/jpeg" 
                onChange={(e) => setImage(e.target.files[0])}/>
            <hr />
            <Button label="Enviar" className='button' onClick={() => register()}/>
        </div>
    );
}