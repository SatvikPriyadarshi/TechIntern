import './Login.css'
import { useState } from 'react'

const Login = () => {
    const [hide, setHide] = useState(false);

    const togglePasswordVisibility = () => {
        setHide(!hide);
    }

    return (
        <div className="imageContainer">
            <img className='ig' src="./background.svg" alt="" />

            <div className="formContainer">
                <p>Log In</p>
                <div className="inputCred">

                    <div className='emailInput'>
                        <i className="fa fa-envelope"></i>
                        <input type="email" placeholder="Email" />
                    </div>

                    <div className="passInput">
                        <i className="fa fa-lock"></i>
                        <input 
                            type={hide ? "password" : "text"} 
                            placeholder="Password" 
                        />
                        <i 
                            className={hide ? "fa fa-eye" : "fa fa-eye-slash"} 
                            aria-hidden="true" 
                            onClick={togglePasswordVisibility}
                            style={{ cursor: 'pointer' }} // Add cursor pointer style
                        ></i>
                    </div>

                    <div className='inputCheckbox'>
                        <input type="checkbox" />
                        <label>Remember me</label>
                    </div>

                    <div className='lgRsButton'>
                        <button>LOGIN</button>
                        <button>REGISTER</button>
                    </div>

                    <div className='fgPass'>
                        <p>Forgot password</p>
                        <p className>Contact Support</p>
                    </div>
                </div>
            </div>

            <div className="grecaptcha-badge">
                <div className="grecaptcha-logo">
                    <iframe
                        title="reCAPTCHA"
                        width="256"
                        height="60"
                        role="presentation"
                        name="a-8gifjrx8ozel"
                        frameBorder="0"
                        scrolling="no"
                        sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation allow-modals allow-popups-to-escape-sandbox allow-storage-access-by-user-activation"
                        src="https://www.google.com/recaptcha/api2/anchor?ar=1&amp;k=6LcT0T8jAAAAAKk9e4vn1LFoWBqoaUX_pNagBt4O&amp;co=aHR0cHM6Ly9kcmFmdGVycy5jb206NDQz&amp;hl=en-GB&amp;v=pPK749sccDmVW_9DSeTMVvh2&amp;size=invisible&amp;cb=i8tm6yl1wh1p"
                    ></iframe>
                </div>
                <div className="grecaptcha-error"></div>
                <textarea
                    id="g-recaptcha-response-100000"
                    name="g-recaptcha-response"
                    className="g-recaptcha-response"
                ></textarea>
            </div>
        </div>
    )
}

export default Login;
