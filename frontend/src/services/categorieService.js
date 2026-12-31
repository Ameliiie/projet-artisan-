
export async function getAllCategories() {
    const response = await fetch('/api/categories');

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || 'Erreur lors de la récupération des catégories.'
        );
    }

    return data;
}
