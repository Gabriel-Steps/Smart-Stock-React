import ButtonSideBarComponent from '../button-side-bar/button-side-bar-component';
import './css/side-bar-style.css';

export default function SideBarComponent() {
    const buttons = [
        {id: 1, label: "Home", icon: <i class="fa-regular fa-house"></i>, route: "/"},
        {id: 2, label: "Dashboards", icon: <i class="fa-solid fa-gauge"></i>, route: "/dashboard"},
        {id: 3, label: "Produtos", icon: <i class="fa-solid fa-shop"></i>, route: "/products"},
        {id: 4, label: "Sobre nós", icon: <i class="fa-regular fa-building"></i>, route: "/aboutUs"},
    ]
    return (
        <div className="div-container-side-bar-component">
            <h1>Smart Stock</h1>
            {buttons.map((button) => (
                <ButtonSideBarComponent label={button.label} icon={button.icon} route={button.route}/>
            ))}
        </div>
    )
}
