
const {
    Utilisateur,
    Artisan
} = require('../models/associations');

const sequelize = require('../config/database');
const bcrypt = require('bcrypt');

// Inscription d'un particulier ou d'un artisan
const registerUser = async (userData) => {
    const {
        nom,
        prenom,
        email,
        mot_de_passe,
        role,
        categorie_declaree,
        metier_declare,
        nom_entreprise,
        adresse_entreprise,
        telephone,
        description,
        site_web
    } = userData;

    const nomNettoye = nom?.trim();
    const prenomNettoye = prenom?.trim();
    const emailNettoye = email?.trim();

    // Vérification des champs personnels
    if (!nomNettoye || !prenomNettoye || !emailNettoye || !mot_de_passe || !role) {
        const error = new Error('Tous les champs obligatoires doivent être renseignés');
        error.statusCode = 400;
        throw error;
    }

    // Vérification du rôle
    if (!['particulier', 'artisan'].includes(role)) {
        const error = new Error('Rôle invalide');
        error.statusCode = 400;
        throw error;
    }

    // Vérification des informations professionnelles
    if (role === 'artisan') {
        if (
            !categorie_declaree?.trim() ||
            !metier_declare?.trim() ||
            !nom_entreprise?.trim() ||
            !adresse_entreprise?.trim()
        ) {
            const error = new Error(
                'La catégorie, le métier, le nom de l’entreprise et son adresse sont obligatoires'
            );
            error.statusCode = 400;
            throw error;
        }

        // Vérification des longueurs maximales
        if (
            categorie_declaree.trim().length > 150 ||
            metier_declare.trim().length > 150
        ) {
            const error = new Error(
                'La catégorie et le métier ne doivent pas dépasser 150 caractères'
            );
            error.statusCode = 400;
            throw error;
        }

        if (nom_entreprise.trim().length > 150) {
            const error = new Error(
                'Le nom de l’entreprise ne doit pas dépasser 150 caractères'
            );
            error.statusCode = 400;
            throw error;
        }

        if (adresse_entreprise.trim().length > 255) {
            const error = new Error(
                'L’adresse de l’entreprise ne doit pas dépasser 255 caractères'
            );
            error.statusCode = 400;
            throw error;
        }
    }

    // Vérification du format de l'adresse email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailNettoye)) {
        const error = new Error('Format d’adresse email invalide');
        error.statusCode = 400;
        throw error;
    }

    // Vérification de la longueur du mot de passe
    if (mot_de_passe.length < 8) {
        const error = new Error('Le mot de passe doit contenir au moins 8 caractères');
        error.statusCode = 400;
        throw error;
    }

    // Vérification de l'unicité de l'email
    const existingUser = await Utilisateur.findOne({
        where: { email: emailNettoye }
    });

    if (existingUser) {
        const error = new Error('Cette adresse email est déjà utilisée');
        error.statusCode = 409;
        throw error;
    }

    // Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

    // Définition du statut selon le rôle
    const statut = role === 'artisan' ? 'en_attente' : 'actif';

    // Création du compte et, si nécessaire, du profil artisan
    const resultat = await sequelize.transaction(async (transaction) => {

        const newUser = await Utilisateur.create({
            nom: nomNettoye,
            prenom: prenomNettoye,
            email: emailNettoye,
            mot_de_passe: hashedPassword,
            role,
            statut
        }, { transaction });

        let newArtisan = null;

        if (role === 'artisan') {
            newArtisan = await Artisan.create({
                id_utilisateur: newUser.id_utilisateur,

                // Pas encore de métier officiel attribué
                id_metier: null,

                // Informations déclarées par l'artisan
                categorie_declaree: categorie_declaree.trim(),
                metier_declare: metier_declare.trim(),

                nom_entreprise: nom_entreprise.trim(),
                adresse_entreprise: adresse_entreprise.trim(),
                telephone: telephone?.trim() || null,
                description: description?.trim() || null,
                site_web: site_web?.trim() || null
            }, { transaction });
        }

        return { newUser, newArtisan };
    });

    // Retour des informations du compte créé
    return {
        id_utilisateur: resultat.newUser.id_utilisateur,
        nom: resultat.newUser.nom,
        prenom: resultat.newUser.prenom,
        email: resultat.newUser.email,
        role: resultat.newUser.role,
        statut: resultat.newUser.statut,
        date_creation: resultat.newUser.date_creation,
        id_artisan: resultat.newArtisan?.id_artisan || null
    };
};


// Récupère les informations d'un utilisateur existant
const getUserProfile = async (id_utilisateur) => {
    const user = await Utilisateur.findByPk(id_utilisateur);

    if (!user) {
        const error = new Error('Utilisateur introuvable');
        error.statusCode = 404;
        throw error;
    }

    return {
        id_utilisateur: user.id_utilisateur,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        date_creation: user.date_creation,
        photo: user.photo
    };
};


// Modification des informations du profil utilisateur
const updateUserProfile = async (id_utilisateur, userData = {}) => {
    const user = await Utilisateur.findByPk(id_utilisateur);

    if (!user) {
        const error = new Error('Utilisateur introuvable');
        error.statusCode = 404;
        throw error;
    }

    // Prépare les nouvelles valeurs
    const updatedData = {};

    const allowedFields = [
        'nom',
        'prenom',
        'email',
        'photo'
    ];

    allowedFields.forEach((field) => {
        if (userData[field] !== undefined) {
            updatedData[field] = userData[field];
        }
    });

    // Vérifie qu'il y a des données à modifier
    if (Object.keys(updatedData).length === 0) {
        const error = new Error('Aucune donnée à modifier');
        error.statusCode = 400;
        throw error;
    }

    // Vérification des types
    for (const [field, value] of Object.entries(updatedData)) {
        if (value !== null && typeof value !== 'string') {
            const error = new Error(`Le champ ${field} doit être une chaîne de caractères`);
            error.statusCode = 400;
            throw error;
        }
    }

    // Vérification du nom et du prénom
    if (
        (updatedData.nom !== undefined &&
            (updatedData.nom === null || !updatedData.nom.trim())) ||
        (updatedData.prenom !== undefined &&
            (updatedData.prenom === null || !updatedData.prenom.trim()))
    ) {
        const error = new Error('Le nom et le prénom ne peuvent pas être vides');
        error.statusCode = 400;
        throw error;
    }

    // Vérification de l'email
    if (updatedData.email !== undefined) {
        if (updatedData.email === null || !updatedData.email.trim()) {
            const error = new Error('L’adresse email ne peut pas être vide');
            error.statusCode = 400;
            throw error;
        }
    }

    // Nettoyage des chaînes de caractères
    ['nom', 'prenom', 'email'].forEach((field) => {
        if (updatedData[field] !== undefined) {
            updatedData[field] = updatedData[field].trim();
        }
    });

    // Vérification du format de l'email
    if (updatedData.email !== undefined) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(updatedData.email)) {
            const error = new Error('Format d’adresse email invalide');
            error.statusCode = 400;
            throw error;
        }
    }

    // Vérification de l'unicité de l'email
    if (updatedData.email) {
        const existingUser = await Utilisateur.findOne({
            where: { email: updatedData.email }
        });

        if (existingUser && existingUser.id_utilisateur !== user.id_utilisateur) {
            const error = new Error('Cette adresse email est déjà utilisée');
            error.statusCode = 409;
            throw error;
        }
    }

    // Vérification des longueurs maximales
    if (updatedData.nom && updatedData.nom.length > 100) {
        const error = new Error('Le nom ne doit pas dépasser 100 caractères');
        error.statusCode = 400;
        throw error;
    }

    if (updatedData.prenom && updatedData.prenom.length > 100) {
        const error = new Error('Le prénom ne doit pas dépasser 100 caractères');
        error.statusCode = 400;
        throw error;
    }

    if (updatedData.email && updatedData.email.length > 100) {
        const error = new Error('L’adresse email ne doit pas dépasser 100 caractères');
        error.statusCode = 400;
        throw error;
    }

    if (updatedData.photo && updatedData.photo.length > 255) {
        const error = new Error('Le chemin de la photo ne doit pas dépasser 255 caractères');
        error.statusCode = 400;
        throw error;
    }

    // Enregistrement des modifications
    await user.update(updatedData);

    // Retourne les informations mises à jour
    return {
        id_utilisateur: user.id_utilisateur,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        date_creation: user.date_creation,
        photo: user.photo
    };
};


module.exports = {
    registerUser,
    getUserProfile,
    updateUserProfile
};
