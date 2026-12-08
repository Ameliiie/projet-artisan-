import '../styles/Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-links">
                    <a href="/mentions-legales">Mentions légales</a>
                    <a href="/donnees-personnelles">Données personnelles</a>
                    <a href="/accessibilite">Accessibilité</a>
                    <a href="/cookies">Cookies</a>
                </div>

                <div className="footer-contact">
                    <p>
                        Adresse de l'entreprise<br />
                        Code postal - Ville<br />
                        France
                    </p>
                    <p>Numéro de téléphone</p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
