import { useState } from "react";
import { MdNightlight } from "react-icons/md";
import { IoIosArrowDropdown } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaStar } from "react-icons/fa";
import { IoMdTrophy } from "react-icons/io";
import { FaRegNewspaper } from "react-icons/fa";
import { FaSackDollar } from "react-icons/fa6";
import { FaUser, FaCog, FaEnvelope,FaMoon , FaBell, FaUserFriends, FaExclamationCircle, FaQuestionCircle, FaHandHoldingUsd } from "react-icons/fa";
import { TbXboxX } from "react-icons/tb";
import "./Navbar.css";
import { useTheme } from "../contexts/ThemeContext.jsx";

const dropdownOptions = [
  { icon: <FaUser />, label: "My Profile" },
  { icon: <FaCog />, label: "Settings" },
  { icon: <FaEnvelope />, label: "Messages" },
  { icon: <FaBell />, label: "Notification" },
  { icon: <FaUserFriends />, label: "Refer a Friend" },
  { icon: <FaUserFriends />, label: "Find Friend" },
  { icon: <FaUser />, label: "My Account" },
  { icon: <FaExclamationCircle />, label: "Pending Requests" },
  { icon: <FaQuestionCircle />, label: "Help" },
  { icon: <FaCog />, label: "Player Exposures" },
  { icon: <FaExclamationCircle />, label: "Privacy Policy" },
  { icon: <FaQuestionCircle />, label: "Find Rules and Scoring" },
  { icon: <FaExclamationCircle />, label: "Terms & Conditions" },
  { icon: <FaHandHoldingUsd />, label: "Help" }
];

const Navbar = () => {
  const [isProfileHovered, setIsProfileHovered] = useState(false);
  const [isMenu, setIsMenu] = useState(true);
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <>
      <div className={`navbar ${isDarkMode ? "dark" : "light"}`}>
        <div className="menuicon2" onClick={() => setIsMenu(!isMenu)}>
          <button id="menuicon2button">
            <GiHamburgerMenu /> 
          </button>
        </div>
        <div className="logo2">
          <img src="./logo.svg" alt="logo" className="img1" />
        </div>
        <div className="leftNav">
          <div className="logo1">
            <img src="./logo.svg" alt="logo" className="img1" />
          </div>
          <div className="buttonOpt">
            <button>Lobby</button>
            <button>My Teams</button>
            <button>Ranking</button>
            <div className="pickem-container">
              <button className="pickem">Pickem</button>
              <div className="new-label">New</div>
            </div>
          </div>
        </div>
        <div className="rightNav">
          <div className="night" onClick={toggleTheme}>
            <MdNightlight className="midnight" />
          </div>
          <div className="line"></div>
          <div className="profile" onClick={() => setIsProfileHovered(!isProfileHovered)}>
            <div className="username">satvik</div>
            <div className="avatar-container">
              <img src="./images.png" alt="Avatar" className="avatar" />
            </div>
            <IoIosArrowDropdown className="icon" />
            <div className={`profile-dropdown ${isProfileHovered ? 'visible' : ''} ${isDarkMode ? 'dark' : 'light'}`} onMouseLeave={() => setIsProfileHovered(false)}>
              {dropdownOptions.map((option, index) => (
                <div key={index} className={`dropdown-item ${isDarkMode ? 'dark' : 'light'}`}>
                  <div className={`dropdown-icon ${isDarkMode ? 'dark' : 'light'}`}>{option.icon}</div>
                  <button className={`dropdown-button ${isDarkMode ? 'dark' : 'light'}`}>{option.label}</button>
                </div>
              ))}
            </div>
          </div>
          <div className="line"></div>
          <div className="currency">$0.00</div>
          <div><button className="deposit-button">Deposit</button></div>
        </div>
      </div>

      <div className={`responsemenu ${isDarkMode ? "dark" : "light"}`}>
        <div className={`menudiv ${isDarkMode ? "dark" : "light"}`}>
          <div className={`menuicon ${isDarkMode ? "dark" : "light"}`}><IoMdTrophy /></div>
          <div>LOBBY</div>
        </div>
        <div className={`menudiv ${isDarkMode ? "dark" : "light"}`}>
          <div className={`menuicon ${isDarkMode ? "dark" : "light"}`}><FaStar /></div>
          <div>MY TEAMS</div>
        </div>
        <div className={`menudiv ${isDarkMode ? "dark" : "light"}`}>
          <div className={`menuicon ${isDarkMode ? "dark" : "light"}`}><FaRegNewspaper /></div>
          <div>NEWS</div>
        </div>
        <div className={`menudiv ${isDarkMode ? "dark" : "light"}`}>
          <div className={`menuicon ${isDarkMode ? "dark" : "light"}`}><FaSackDollar /></div>
          <div>WALLET</div>
        </div>
      </div>
      
      <div className={`sidebar-overlay ${isMenu ? "active" : ""}`} onClick={() => setIsMenu(false)}>
  <div className={`sidebar ${isMenu ? "active" : ""} ${isDarkMode ? "dark" : "light"}` } onClick={(e) => e.stopPropagation()}>
    <div className={`top-icons ${isDarkMode ? "dark" : "light"}`}>
      <TbXboxX className="icon close-icon" id="closeit" onClick={() => setIsMenu(false)} />
      <FaUserFriends className="icon" />
      <FaEnvelope className="icon" />
      <FaBell className="icon" />
      <FaMoon className="icon" onClick={toggleTheme} />
    </div>

    <div className={`profile-section ${isDarkMode ? "dark" : "light"}`}>
      <div className="profile-pic">
        <img src="./images.png" alt="Profile" />
      </div>
      <span className={`profile-name ${isDarkMode ? "dark" : "light"}`}>Satvik</span>
    </div>
  </div>
</div>


    </>
  );
};

export default Navbar;
