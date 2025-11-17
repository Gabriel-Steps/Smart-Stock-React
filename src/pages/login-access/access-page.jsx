import React from 'react'
import './css/login-access-style.css';
import ImageWarehouse from '../../assets/warehouse-image.jpg';
import CardAccessFormComponent from '../../components/card-access-form/card-access-form-component';

export default function AccessPage() {
  return (
    <div className='div-container-page'>
        <div className="div-container-card-access">
          <div className="div-container-card-access-image">
            <img src={ImageWarehouse} alt="Image warehouse" />
          </div>
          <CardAccessFormComponent />
        </div>
    </div>
  )
}
