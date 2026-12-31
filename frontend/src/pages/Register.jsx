
import { useState, useEffect } from 'react';
import '../styles/Register.css';
import artisanImage from '../assets/images/artisan.1.jpg';
import { registerUser } from '../services/authService';
import { getAllCategories } from '../services/categorieService';

function Register() {
    const [role, setRole] = useState('particulier');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    // Gestion des catégories
    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);
    const [categoriesError, setCategoriesError] = useState('');

    // Gestion de la catégorie choisie
    const [categorieSelectionnee, setCategorieSelectionnee] = useState('');
    const [categorieAutre, setCategorieAutre] = useState('');

    // Récupération des catégories depuis le BACK
    useEffect(() => {
        const chargerCategories = async () => {
            try {
                const data = await getAllCategories();
                setCategories(data);
            } catch (error) {
                setCategoriesError(error.message);
            } finally {
                setCategoriesLoading(false);
            }
        };

        chargerCategories();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const form = event.currentTarget;

        setError('');
        setSuccess('');

        // Récupération des données du formulaire
        const formData = new FormData(form);

        const nom = formData.get('nom')?.trim();
        const prenom = formData.get('prenom')?.trim();
        const email = formData.get('email')?.trim();
        const mot_de_passe = formData.get('mot_de_passe');
        const confirmation = formData.get('confirmation');

        // Vérification du mot de passe
        if (mot_de_passe !== confirmation) {
            setError('Les mots de passe ne correspondent pas.');
            return;
        }

        // Adaptation du rôle au format attendu par le BACK
        const roleUtilisateur =
            role === 'professionnel' ? 'artisan' : 'particulier';

        // Données communes
        const userData = {
            nom,
            prenom,
            email,
            mot_de_passe,
            role: roleUtilisateur
        };

        // Données professionnelles
        if (role === 'professionnel') {
            const categorieDeclaree =
                categorieSelectionnee === 'autre'
                    ? categorieAutre.trim()
                    : categories.find(
                        (categorie) =>
                            String(categorie.id_categorie) === categorieSelectionnee
                    )?.categorie;

            const metierDeclare = formData.get('metier_declare')?.trim();

            if (!categorieDeclaree) {
                setError('Veuillez sélectionner ou renseigner une catégorie.');
                return;
            }

            if (!metierDeclare) {
                setError('Veuillez renseigner votre métier.');
                return;
            }

            userData.nom_entreprise = formData.get('nom_entreprise')?.trim();
            userData.categorie_declaree = categorieDeclaree;
            userData.metier_declare = metierDeclare;
            userData.adresse_entreprise =
                formData.get('adresse_entreprise')?.trim();
        }

        try {
            setLoading(true);

            await registerUser(userData);

            if (role === 'professionnel') {
                setSuccess(
                    'Votre demande de création de compte a été envoyée. Votre compte est en attente de validation par un administrateur.'
                );
            } else {
                setSuccess('Votre compte a été créé avec succès !');
            }

            form.reset();
            setRole('particulier');
            setCategorieSelectionnee('');
            setCategorieAutre('');
            setShowPassword(false);
            setShowConfirmation(false);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="register-page">

            <section className="register-form-container">

                <h1>Créer mon compte</h1>

                <p className="register-subtitle">
                    Rejoignez notre communauté et retrouvez facilement
                    vos demandes et vos artisans favoris.
                </p>

                <form onSubmit={handleSubmit}>

                    {/* Choix du type de compte */}
                    <div className="register-field">
                        <label htmlFor="role">Je suis</label>

                        <select
                            id="role"
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                        >
                            <option value="particulier">Particulier</option>
                            <option value="professionnel">Professionnel</option>
                        </select>
                    </div>

                    {/* Informations personnelles */}
                    <div className="register-field">
                        <label htmlFor="nom">Nom</label>
                        <input
                            type="text"
                            id="nom"
                            name="nom"
                            placeholder="Nom"
                            required
                        />
                    </div>

                    <div className="register-field">
                        <label htmlFor="prenom">Prénom</label>
                        <input
                            type="text"
                            id="prenom"
                            name="prenom"
                            placeholder="Prénom"
                            required
                        />
                    </div>

                    <div className="register-field">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Email"
                            required
                        />
                    </div>

                    {/* Mot de passe */}
                    <div className="register-field">
                        <label htmlFor="mot_de_passe">Mot de passe</label>

                        <div className="register-password-container">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="mot_de_passe"
                                name="mot_de_passe"
                                placeholder="Mot de passe"
                                required
                            />

                            <button
                                type="button"
                                className="register-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Masquer' : 'Afficher'}
                            </button>
                        </div>
                    </div>

                    {/* Confirmation du mot de passe */}
                    <div className="register-field">
                        <label htmlFor="confirmation">
                            Confirmer le mot de passe
                        </label>

                        <div className="register-password-container">
                            <input
                                type={showConfirmation ? 'text' : 'password'}
                                id="confirmation"
                                name="confirmation"
                                placeholder="Confirmer le mot de passe"
                                required
                            />

                            <button
                                type="button"
                                className="register-password-toggle"
                                onClick={() => setShowConfirmation(!showConfirmation)}
                            >
                                {showConfirmation ? 'Masquer' : 'Afficher'}
                            </button>
                        </div>
                    </div>

                    {/* Informations professionnelles */}
                    {role === 'professionnel' && (
                        <>
                            <div className="register-field">
                                <label htmlFor="nom_entreprise">
                                    Nom de l'entreprise
                                </label>

                                <input
                                    type="text"
                                    id="nom_entreprise"
                                    name="nom_entreprise"
                                    placeholder="Nom de l'entreprise"
                                    required
                                />
                            </div>

                            {/* Choix de la catégorie */}
                            <div className="register-field">
                                <label htmlFor="categorie">
                                    Secteur d'activité
                                </label>

                                <select
                                    id="categorie"
                                    value={categorieSelectionnee}
                                    onChange={(event) => {
                                        setCategorieSelectionnee(event.target.value);
                                        setCategorieAutre('');
                                    }}
                                    required
                                    disabled={categoriesLoading || !!categoriesError}
                                >
                                    <option value="">
                                        Sélectionner une catégorie
                                    </option>

                                    {categories.map((categorie) => (
                                        <option
                                            key={categorie.id_categorie}
                                            value={categorie.id_categorie}
                                        >
                                            {categorie.categorie}
                                        </option>
                                    ))}

                                    <option value="autre">Autre</option>
                                </select>

                                {categoriesLoading && (
                                    <p>Chargement des catégories...</p>
                                )}

                                {categoriesError && (
                                    <p className="register-error">
                                        {categoriesError}
                                    </p>
                                )}
                            </div>

                            {/* Champ affiché si Autre est sélectionné */}
                            {categorieSelectionnee === 'autre' && (
                                <div className="register-field">
                                    <label htmlFor="categorieAutre">
                                        Précisez votre secteur d'activité
                                    </label>

                                    <input
                                        type="text"
                                        id="categorieAutre"
                                        value={categorieAutre}
                                        onChange={(event) =>
                                            setCategorieAutre(event.target.value)
                                        }
                                        placeholder="Votre secteur d'activité"
                                        required
                                    />
                                </div>
                            )}

                            {/* Métier en saisie libre */}
                            <div className="register-field">
                                <label htmlFor="metier_declare">
                                    Votre métier
                                </label>

                                <input
                                    type="text"
                                    id="metier_declare"
                                    name="metier_declare"
                                    placeholder="Ex : Ébéniste, plombier..."
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="adresse_entreprise">
                                    Adresse de l'entreprise
                                </label>

                                <input
                                    type="text"
                                    id="adresse_entreprise"
                                    name="adresse_entreprise"
                                    placeholder="Adresse de l'entreprise"
                                    required
                                />
                            </div>
                        </>
                    )}

                    {/* Acceptation des conditions */}
                    <div className="register-conditions">
                        <input
                            type="checkbox"
                            id="conditions"
                            name="conditions"
                            required
                        />

                        <label htmlFor="conditions">
                            J'accepte les conditions d'utilisation
                            et la politique de confidentialité.
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="register-button"
                        disabled={loading}
                    >
                        {loading ? 'Inscription en cours...' : "S'inscrire"}
                    </button>

                </form>

                {error && (
                    <p className="register-error">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="register-success">
                        {success}
                    </p>
                )}

            </section>

            <section className="register-presentation">

                <img
                    src={artisanImage}
                    alt="Artisan travaillant dans son atelier"
                    className="register-image"
                />

                <div className="register-presentation-content">
                    <h2>Tous les savoir-faire près de chez vous</h2>

                    <p>
                        Retrouvez les artisans de votre région
                        et découvrez leurs savoir-faire.
                    </p>
                </div>

            </section>

        </main>
    );
}

export default Register;
