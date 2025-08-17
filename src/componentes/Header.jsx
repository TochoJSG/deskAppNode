import '../styles/App.css';
/*const coorp = require('../assets/logo.png');
const adming = require('../assets/adming.jpg');*/
function Header(){
    return (
        <div className="header">
            <div>
                <a href="comercializadora-tocha.com" target="_blank">
                    <img className="logo" src='../assets/logo.png' alt='cargando...'/>
                </a>
            </div>
            <div>
                <h2 className="coorp">
                    Comercializadora Tocha
                </h2>
            </div>
            <div>
                <a href="comercializadora-tocha.com" target="_blank">
                    <img className="logo" src='../assets/adming.jpg' alt="cargando..."/>
                </a>
            </div>
        </div>
    );
}
export default Header;