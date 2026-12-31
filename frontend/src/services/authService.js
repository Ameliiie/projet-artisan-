
export async function loginUser(email, mot_de_passe) {
    const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            mot_de_passe
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Erreur lors de la connexion.');
    }

    return data;
}

// Inscription d'un nouvel utilisateur
export async function registerUser(userData) {
    const response = await fetch('/api/utilisateurs', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur lors de l'inscription.");
    }

    return data;
}

// Récupérer les informations de l'utilisateur connecté
export function getStoredUser() {
    const user = localStorage.getItem('user');

    if (!user) {
        return null;
    }

    try {
        return JSON.parse(user);
    } catch (error) {
        return null;
    }
}

// Déconnecter l'utilisateur
export function logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}
