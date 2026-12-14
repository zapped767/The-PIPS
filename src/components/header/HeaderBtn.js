import React from "react";

import { IoIosMenu } from "react-icons/io";

const HeaderBtn = () => {
  /* =========================================================
     OPEN MOBILE MENU
  ========================================================= */
  const triggerMobileMenu = () => {
    const offcanvasMobileMenu = document.querySelector(
      "#offcanvas-mobile-menu"
    );

    if (offcanvasMobileMenu) {
      offcanvasMobileMenu.classList.add("active");
    }
  };

  return (
    <div className="header-btn-wrapper">

      {/* =====================================================
          DESKTOP NAVBAR BUTTONS
      ====================================================== */}
      <ul className="accounts d-none d-lg-flex">

        {/* LOGIN */}
<li>
  <a
    className="header-login-btn"
    href="https://portal.thepips.com/login"
  >
    Login
  </a>
</li>

{/* REGISTER */}
<li>
  <a
    className="header-signin-btn"
    href="https://portal.thepips.com/register"
  >
    Register
  </a>
</li>

      </ul>


      {/* =====================================================
          MOBILE HAMBURGER
      ====================================================== */}
      <div className="mobile-button-wrapper d-block d-xl-none text-right">

        <button
          type="button"
          className="mobile-aside-button"
          onClick={triggerMobileMenu}
          aria-label="Open mobile menu"
        >
          <IoIosMenu />
        </button>

      </div>

    </div>
  );
};

export default HeaderBtn;