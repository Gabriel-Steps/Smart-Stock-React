import React from 'react'
import SideBarComponent from '../../components/side-bar/side-bar-component'
import './css/home-style.css';
import CardHomePageComponent from '../../components/card-home-page/card-home-page-component';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();
  const cards = [
    {
      id: 1, 
      icon: <i className="fa-solid fa-boxes-packing" style={{color: "#0000ff"}}></i>, 
      title: "Gestão de Estoque", 
      description: "Controle completo do inventário com alertas automáticos de reposição"
    },
    {
      id: 2, 
      icon: <i className="fa-solid fa-chart-line" style={{color: "#63E6BE"}}></i>, 
      title: "Análise em Tempo Real", 
      description: "Relatórios detalhados e métricas para decisões estratégicas"
    },
    {
      id: 3, 
      icon: <i className="fa-solid fa-shield-virus" style={{color: "#B197FC;"}}></i>, 
      title: "Segurança Total", 
      description: "Proteção de dados e controle de acesso por níveis de permissão"
    },
    {
      id: 4, 
      icon: <i className="fa-solid fa-bolt-lightning" style={{color: "#63E6BE"}}></i>, 
      title: "Automação Inteligente", 
      description: "Processos automatizados para aumentar a eficiência operacional"
    },
  ]
  return (
    <div className="div-container-home-page">
      <SideBarComponent />
      <div className="div-container-page-info-home">
        <div className="div-container-presentation-home-page">
          <h1>Sistema de Warehouse <br /> <b>Inteligente e Eficiente</b></h1>
            <p className="descricao">
              Gerencie seu armazém com tecnologia de ponta. Controle total do estoque,
              pedidos e operações em uma plataforma integrada.
            </p>
            <div className="div-container-buttons">
              <button className='primary' onClick={() => navigate("/dashboard")}>Acessar Dashboard</button>
              <button className='secondary' onClick={() => navigate("/aboutUs")}>Saiba Mais</button>
            </div>
        </div>
        <div className="div-container-cards">
          <h1>Recursos Principais</h1>
          <p className="descricao">
            Tudo que você precisa para gerenciar seu armazém
          </p>
          <div className="cards">
            {cards.map((card) => (
              <CardHomePageComponent icon={card.icon} title={card.title} description={card.description} key={card.id}/>
            ))}
          </div>
        </div>
        <div className="div-container-card-message">
            <div className="card-message">
              <h1>Pronto para Otimizar Seu Armazém?</h1>
              <p className='descricao'>
                Comece agora a transformar a gestão do seu armazém com nossa plataforma completa
              </p>
              <button className='primary' onClick={() => navigate("/dashboard")}>Começar Agora</button>
            </div>
        </div>
      </div>
    </div>
  )
}
