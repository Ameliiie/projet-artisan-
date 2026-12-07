
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/Header.css";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    // Simulation : à relier à l'authentification plus tard
    const isLoggedIn = false;

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <header className="header">
                <div className="header-container">

                    {/* Bouton burger mobile */}
                    <button
                        className="burger-button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Ouvrir le menu"
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    {/* Logo */}
                    <div className="header-logo">
                        <NavLink to="/" onClick={closeMenu}>
                            <img src="" alt="Logo Trouve ton artisan" />
                        </NavLink>
                    </div>

                    {/* Navigation ordinateur */}
                    <nav className="header-nav">
                        <ul>
                            <li>
                                <NavLink to="/artisans?categorie=batiment">
                                    Bâtiment
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/artisans?categorie=alimentation">
                                    Alimentation
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/artisans?categorie=services">
                                    Services
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/artisans">
                                    Autres catégories
                                </NavLink>
                            </li>
                        </ul>
                    </nav>

                    {/* Profil ordinateur */}
                    <div className="header-profile">
                        {isLoggedIn ? (
                            <NavLink to="/profil">Mon profil</NavLink>
                        ) : (
                            <ul>
                                <li>
                                    <NavLink to="/connexion">
                                        Connexion
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/inscription">
                                        Inscription
                                    </NavLink>
                                </li>
                            </ul>
                        )}
                    </div>

                </div>
            </header>

            {/* Fond assombri */}
            {menuOpen && (
                <div
                    className="mobile-overlay"
                    onClick={closeMenu}
                ></div>
            )}

            {/* Menu latéral mobile */}
            <nav className={`mobile-menu ${menuOpen ? "open" : ""}`}>

                <div className="mobile-menu-header">
                    <span>Menu</span>
                    <button onClick={closeMenu} aria-label="Fermer le menu">
                        &times;
                    </button>
                </div>

                <ul>
                    <li>
                        <NavLink to="/" onClick={closeMenu}>
                            Accueil
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/artisans" onClick={closeMenu}>
                            Rechercher un artisan
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/artisans" onClick={closeMenu}>
                            Nos catégories
                        </NavLink>
                    </li>
                </ul>

                <div className="mobile-menu-account">
                    {isLoggedIn ? (
                        <>
                            <h3>Compte</h3>
                            <NavLink to="/profil" onClick={closeMenu}>
                                Mon profil
                            </NavLink>
                            <NavLink to="/favoris" onClick={closeMenu}>
                                Mes favoris
                            </NavLink>
                            <NavLink to="/demandes" onClick={closeMenu}>
                                Mes demandes
                            </NavLink>
                            <button onClick={closeMenu}>
                                Déconnexion
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/connexion" onClick={closeMenu}>
                                Connexion
                            </NavLink>
                            <NavLink to="/inscription" onClick={closeMenu}>
                                Inscription
                            </NavLink>
                        </>
                    )}
                </div>

            </nav>
        </>
    );
}

export default Header;
