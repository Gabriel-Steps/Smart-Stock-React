import React from 'react'
import './css/button-access-style.css'

export default function ButtonAccessComponent({onClick, label, selected}) {
  return (
    <button
    onClick={onClick}
    className={selected === true ? 'button-access-component selected' : 'button-access-component'}>
        {label}
    </button>
  )
}
