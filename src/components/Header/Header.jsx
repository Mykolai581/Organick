import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "./Header.css";
import Logo from "../../../img/Logo.svg";
import Search from "../../../img/icons/Search.svg";
import Modal from "../Modal/Modal";
import ArrowDown from "../../../img/icons/ArrowDown.svg";
import Carts from "../../../img/icons/Carts.svg";
import useCart from "../CartProvider/useCart.js";

export default function Header() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [openSubMenu, setOpenMenu] = useState(false);
  const submenuRef = useRef(null);
  const { cartItems } = useCart();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const vegetablesAndFruits = [
    "Onion",
    "Apple",
    "Tomato",
    "Fresh Banana Fruites",
    "Orange",
    "Watermelon",
    "White Nuts",
    "Vegan Red Tomato",
    "Mung Bean",
    "Brown Hazelnut",
  ];

  const filteredResults = vegetablesAndFruits.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (submenuRef.current && !submenuRef.current.contains(event.target)) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.addEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMouseSubMenu = () => setOpenMenu(!openSubMenu);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <a href="#" className="header__logo-link">
            <img src={Logo} alt="Logo" />
          </a>
        </div>

        <div className="burger-menu">
          <button
            className={`burger-button ${isOpen ? "open" : ""}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={`header__menu ${isOpen ? "menu-open" : ""}`}>
          <nav className="menu__body">
            <ul className="menu__list">
              <li className="menu__item">
                <Link to="/" className="menu__link" onClick={toggleMenu}>
                  Home
                </Link>
              </li>
              <li className="menu__item">
                <Link to="/about" className="menu__link" onClick={toggleMenu}>
                  About
                </Link>
              </li>
              <li
                className="menu__item menu__item-submenu"
                onClick={handleMouseSubMenu}
                ref={submenuRef}
              >
                <button
                  className="button-submenu"
                  onClick={() => setOpenMenu(!openSubMenu)}
                >
                  Pages <img src={ArrowDown} alt="ArrowDown" />
                </button>
                <ul className={`header__submenu ${openSubMenu ? "show" : ""}`}>
                  <li className="header__submenu-item">
                    <Link
                      to="/services"
                      className="menu__link"
                      onClick={toggleMenu}
                    >
                      Services
                    </Link>
                  </li>
                  <li className="header__submenu-item">
                    <Link
                      to="/contact"
                      className="menu__link"
                      onClick={toggleMenu}
                    >
                      Contact
                    </Link>
                  </li>
                  <li className="header__submenu-item">
                    <Link
                      to="/team"
                      className="menu__link"
                      onClick={toggleMenu}
                    >
                      Team
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="menu__item">
                <Link to="/shop" className="menu__link" onClick={toggleMenu}>
                  Shop
                </Link>
              </li>
              <li className="menu__item">
                <a href="#" className="menu__link" onClick={toggleMenu}>
                  Projects
                </a>
              </li>
              <li className="menu__item">
                <a href="#" className="menu__link" onClick={toggleMenu}>
                  News
                </a>
              </li>
            </ul>
          </nav>
          <div className="header__info">
            <div className="header__search search">
              <button
                className={`search__button ${modalIsOpen ? "move-left" : ""}`}
                onClick={() => setModalIsOpen(!modalIsOpen)}
              >
                <img src={Search} alt="Search" />
              </button>
              <Modal isOpen={modalIsOpen} onClose={() => setModalIsOpen(false)}>
                <h2 className="search__title">Site search</h2>
                <div className="search__modal">
                  <input
                    className="search-modal__input"
                    type="text"
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                <div className="search__results">
                  {query.trim() !== "" &&
                    (filteredResults.length > 0 ? (
                      filteredResults.map((res, index) => (
                        <a href="#" className="search__link" key={index}>
                          {res}
                        </a>
                      ))
                    ) : (
                      <div className="search__none">Nothing found</div>
                    ))}
                </div>
              </Modal>
            </div>
            <div className="header__carts carts">
              <div className="carts__image">
                <img src={Carts} alt="Carts" />
              </div>
              Cart ({cartItems.length})
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
