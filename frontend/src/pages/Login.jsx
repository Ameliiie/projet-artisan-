
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';
import '../styles/Login.css';

function Login() {
    const navigate = useNavigate();

    // États du formulaire
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);

    // États de gestion de la connexion
    const [chargement, setChargement] = useState(false);
    const [erreur, setErreur] = useState('');

    // Soumission du formulaire
    const handleSubmit = async (event) => {
        event.preventDefault();

        setErreur('');
        setChargement(true);

        try {
            // Appel du service d'authentification
            const data = await loginUser(email, motDePasse);

            // Enregistrement du token et des informations utilisateur
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            // Redirection vers l'accueil après connexion
            navigate('/');

        } catch (error) {
            setErreur(error.message);

        } finally {
            setChargement(false);
        }
    };

    return (
        <main className="login-page">
            <section className="login-container">

                {/* Image de présentation */}
                <div className="login-image">
                    <img
                        src="/images/connexion.jpg"
                        alt="Personne utilisant un téléphone devant un ordinateur"
                    />
                </div>

                {/* Formulaire de connexion */}
                <div className="login-form-container">

                    <h1>Connexion</h1>

                    <form onSubmit={handleSubmit}>

                        {/* Adresse e-mail */}
                        <div className="login-field">
                            <label htmlFor="email">
                                Adresse e-mail
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Adresse email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                autoComplete="email"
                                required
                            />
                        </div>

                        {/* Mot de passe */}
                        <div className="login-field">
                            <label htmlFor="mot_de_passe">
                                Mot de passe
                            </label>

                            <div className="password-input-container">
                                <input
                                    type={afficherMotDePasse ? 'text' : 'password'}
                                    id="mot_de_passe"
                                    name="mot_de_passe"
                                    placeholder="Mot de passe"
                                    value={motDePasse}
                                    onChange={(event) => setMotDePasse(event.target.value)}
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
                                    aria-label={
                                        afficherMotDePasse
                                            ? 'Masquer le mot de passe'
                                            : 'Afficher le mot de passe'
                                    }
                                >
                                    {afficherMotDePasse ? 'Masquer' : 'Afficher'}
                                </button>
                            </div>
                        </div>

                        {/* Mot de passe oublié */}
                        <div className="forgot-password">
                            <Link to="/mot-de-passe-oublie">
                                Mot de passe oublié ?
                            </Link>
                        </div>

                        {/* Message d'erreur */}
                        {erreur && (
                            <p className="login-error" role="alert">
                                {erreur}
                            </p>
                        )}

                        {/* Bouton de connexion */}
                        <button
                            type="submit"
                            className="login-button"
                            disabled={chargement}
                        >
                            {chargement
                                ? 'Connexion en cours...'
                                : 'Se connecter'}
                        </button>

                    </form>

                    {/* Accès à l'inscription */}
                    <div className="login-register-link">
                        <p>Vous n'avez pas encore de compte ?</p>

                        <Link to="/inscription">
                            Inscription
                        </Link>
                    </div>

                </div>
            </section>
        </main>
    );
}

export default Login;
