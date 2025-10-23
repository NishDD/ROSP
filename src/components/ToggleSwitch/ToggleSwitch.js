import React, { useState, useContext } from "react";
import emoji from "react-easy-emoji";
import StyleContext from "../../contexts/StyleContext";
import "./ToggleSwitch.scss";

const ToggleSwitch = () => {
  const { isDark } = useContext(StyleContext);
  const [isChecked, setChecked] = useState(isDark);
  const styleContext = useContext(StyleContext);

  const handleThemeToggle = () => {
    // Toggle theme
    styleContext.changeTheme();
    setChecked(!isChecked);

    // Close mobile navbar if open (for screens <= 770px)
    if (window.innerWidth <= 770) {
      closeMobileNavbar();
    }
  };

  const closeMobileNavbar = () => {
    // Try multiple selectors to find the menu checkbox
    const menuSelectors = [
      '#menu-btn',
      '.menu-btn',
      'input[type="checkbox"].menu-btn',
      'input.menu-btn',
      '.header input[type="checkbox"]'
    ];

    for (const selector of menuSelectors) {
      const menuCheckbox = document.querySelector(selector);
      if (menuCheckbox && menuCheckbox.checked) {
        menuCheckbox.checked = false;
        break;
      }
    }
  };

  return (
    <label className="switch">
      <input
        type="checkbox"
        checked={isDark}
        onChange={handleThemeToggle} // Updated to use new handler
      />
      <span className="slider round">
        <span className="emoji">{isChecked ? emoji("🌜") : emoji("☀")}</span>
      </span>
    </label>
  );
};
export default ToggleSwitch;
