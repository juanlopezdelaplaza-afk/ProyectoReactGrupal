import Logo from "./Logo";

function HeaderInicioHome() {
    return ( 
    
    <>
    <header className="bodyHeader">
        <Logo />
        <div className="buttonsHeader">
            <button>Populares </button>
            <button>Recomendaciones</button>
            <div className="userHeader">
                UserName 
                <div className="userImage">

                </div>
            </div>
        </div>
    </header>
    </> );
}

export default HeaderInicioHome;