export async function getAllMetiers() {
    const response = await fetch('/api/metiers');

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || 'Erreur lors de la récupération des métiers.'
        );
    }

    return data;
}
