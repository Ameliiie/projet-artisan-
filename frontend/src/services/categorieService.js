export async function getAllCategories() {
    const response = await fetch('/api/categories');

    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des catégories');
    }

    return response.json();
}