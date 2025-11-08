import './Navbar.css';

const Navbar = () => {
    return (
        <div className="container">
            <div className="imgDiv">
                <img className="img" src="https://cdn.drafters.com/assets/default/new/images/logo-red.png" alt="Logo" />
            </div>

            <div className="lgDiv">
                <button className="button">LOG IN</button>
                <button className="button-signup">SIGN UP</button>
            </div>
        </div>
    );
}

export default Navbar;
