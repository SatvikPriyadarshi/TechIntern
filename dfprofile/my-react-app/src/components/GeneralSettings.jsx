import { useState } from "react";
import { IoMdSettings } from "react-icons/io";
import { FaUser, FaLock, FaBell } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { TbXboxX } from "react-icons/tb";
import "./GeneralSettings.css";
import { useTheme } from "../contexts/ThemeContext";

const GeneralSettings = () => {
  const [isGsClick, setGsClick] = useState(false);
  const { isDarkMode } = useTheme();

  return (
    <>
      <div className={`settings-container ${isDarkMode ? "dark" : "light"}`}>
        <h2 className="settings-title">General Settings</h2>
        <hr className={`horizontal-line ${isDarkMode ? "dark" : "light"}`} />
        <div className={`tabs-container ${isDarkMode ? "dark" : "light"}`}>
          <div className={`tab ${isDarkMode ? "dark" : "light"}`}>
            <IoMdSettings className={`tab-icon ${isDarkMode ? "dark" : "light"}`} />
            <span className={`tab-label ${isDarkMode ? "dark" : "light"}`}>Profile</span>
          </div>
          <div className={`tab ${isDarkMode ? "dark" : "light"}`}>
            <FaUser className={`tab-icon ${isDarkMode ? "dark" : "light"}`} />
            <span className={`tab-label ${isDarkMode ? "dark" : "light"}`}>My Account</span>
          </div>
          <div className={`tab ${isDarkMode ? "dark" : "light"}`}>
            <FaLock className={`tab-icon ${isDarkMode ? "dark" : "light"}`} />
            <span className={`tab-label ${isDarkMode ? "dark" : "light"}`}>Privacy</span>
          </div>
          <div className={`tab ${isDarkMode ? "dark" : "light"}`}>
            <FaBell className={`tab-icon ${isDarkMode ? "dark" : "light"}`} />
            <span className={`tab-label ${isDarkMode ? "dark" : "light"}`}>Notifications</span>
          </div>
        </div>

        <div className={`settingOption ${isDarkMode ? "dark" : "light"}`}>
          <div className="doRow">
            <div className="label">Verified</div>
            <div className="value red">No</div>
            <div className="privacy"></div>
            <button className={`value2 action ${isDarkMode ? "dark-button" : "light-button"}`}>Click here to verify</button>
          </div>
          <hr className={`lines ${isDarkMode ? "dark" : "light"}`} />
          <div className="doRow">
            <div className="label">Hometown</div>
            <div className="value">Rajasthan</div>
            <div className="privacy"></div>
            <button className={`value2 action ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
            <button className={`value3 action ${isDarkMode ? "dark-button" : "light-button"}`}>Show</button>
          </div>
          <hr className={`lines ${isDarkMode ? "dark" : "light"}`} />
          <div className="doRow">
            <div className="label">Date of Birth</div>
            <div className="value">20 years</div>
            <div className="privacy"></div>
            <button className={`value2 action ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
            <button className={`value3 action ${isDarkMode ? "dark-button" : "light-button"}`}>Hide</button>
          </div>
          <hr className={`lines ${isDarkMode ? "dark" : "light"}`} />
          <div className="doRow">
            <div className="label">Time Zone</div>
            <div className="value">America/Toronto</div>
            <div className="privacy"></div>
            <button className={`value2 action ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
          </div>
          <hr className={`lines ${isDarkMode ? "dark" : "light"}`} />
          <div className="doRow">
            <div className="label">Auto Swap</div>
            <div className="value">Off</div>
            <div className="privacy"></div>
            <button className={`value2 action ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
          </div>
          <hr className={`lines ${isDarkMode ? "dark" : "light"}`} />
          <div className="doRow">
            <div className="label">Pick Sound</div>
            <div className="value">ON</div>
            <div className="privacy"></div>
            <button className={`value2 action ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
          </div>
          <hr className={`lines ${isDarkMode ? "dark" : "light"}`} />
          <div className="doRow">
            <div className="label">Image</div>
            <div className="img">
              <img src="./images.png" alt="Profile" />
            </div>
            <div className="privacy"></div>
            <button className={`value2 action ${isDarkMode ? "dark-button" : "light-button"}`}>Change/Upload</button>
          </div>
        </div>
      </div>

      <div className={`privateContainer ${isDarkMode ? "dark" : "light"}`}>
        <div className={`GS ${isDarkMode ? "dark" : "light"}`}>
          <div className={`GS-header ${isDarkMode ? "dark" : "light"}`}>
            <button className={`GSbutton ${isDarkMode ? "dark-button" : "light-button"}`} onClick={() => setGsClick(!isGsClick)}>
              {isGsClick ? <TbXboxX /> : <GiHamburgerMenu />}
            </button>
            <span id="gs">General settings</span>
          </div>
        </div>

        <div className="propic">
          <div className="propicDivimg">
            <div className="propic-img">
              <img src="./images.png" alt="" /> img
            </div>
            <button className={`responsive-button propic-img-button ${isDarkMode ? "dark-button" : "light-button"}`}>Change/Upload</button>
          </div>
          <hr />
          <div className="propicDiv">
            <div className="propic-content">
              <span className="textsetting">Verified</span>
              <span id="red">No</span>
            </div>
            <div className="propic-button-container">
              <button className={`propicbutton ${isDarkMode ? "dark-button" : "light-button"}`}>Click here to verify</button>
            </div>
          </div>
          <hr />
          <div className="propicDiv">
            <div className="propic-content">
              <span className="textsetting">Hometown</span>
              <span className="textsetting">Rajasthan</span>
            </div>
            <div className="propic-button-container">
              <button className={`propicbutton textsetting ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
              <button className={`propicbutton textsetting ${isDarkMode ? "dark-button" : "light-button"}`}>Show</button>
            </div>
          </div>
          <hr />
          <div className="propicDiv">
            <div className="propic-content">
              <span className="textsetting">Date of Birth</span>
              <span className="textsetting">20 years</span>
            </div>
            <div className="propic-button-container">
              <button className={`propicbutton textsetting ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
              <button className={`propicbutton textsetting ${isDarkMode ? "dark-button" : "light-button"}`}>Hide</button>
            </div>
          </div>
          <hr />
          <div className="propicDiv">
            <div className="propic-content">
              <span className="textsetting">Time Zone</span>
              <span className="textsetting">America/Toronto</span>
            </div>
            <div className="propic-button-container">
              <button className={`propicbutton textsetting ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
            </div>
          </div>
          <hr />
          <div className="propicDiv">
            <div className="propic-content">
              <span className="textsetting">Auto Swap</span>
              <span className="textsetting">Off</span>
            </div>
            <div className="propic-button-container">
              <button className={`propicbutton textsetting ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
            </div>
          </div>
          <hr />
          <div className="propicDiv">
            <div className="propic-content">
              <span className="textsetting">Pick Sound</span>
              <span className="textsetting">On</span>
            </div>
            <div className="propic-button-container">
              <button className={`propicbutton ${isDarkMode ? "dark-button" : "light-button"}`}>Edit</button>
            </div>
          </div>
          <hr />
        </div>
      </div>
    </>
  );
};

export default GeneralSettings;
