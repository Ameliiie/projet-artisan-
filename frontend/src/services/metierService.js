export async function getAllMetiers() {
    const response = await fetch('/api/metiers');

    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des métiers');
    }

    return response.json();
}