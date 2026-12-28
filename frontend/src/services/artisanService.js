export async function getAllArtisans(filters = {}) {

    const params = new URLSearchParams(
        Object.entries(filters).filter(([key, value]) =>
            value !== undefined && value !== null && value !== ''
        )
    );

    const response = await fetch(
        `/api/artisans${params.toString() ? `?${params}` : ''}`
    );

    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des artisans');
    }

    return response.json();
}

export async function getArtisanById(id) {
    const response = await fetch(`/api/artisans/${id}`);

    if (!response.ok) {
        throw new Error('Impossible de récupérer la fiche artisan');
    }

    return response.json();
}