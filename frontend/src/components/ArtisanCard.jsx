
import '../styles/ArtisanCard.css';

function ArtisanCard({ artisan }) {
    return (
        <div className="artisan-card">

            {artisan.photo ? (
                <img
                    src={artisan.photo}
                    alt={artisan.nom_entreprise}
                    className="img-fluid"
                />
            ) : (
                <div
                    className="artisan-card-image-placeholder"
                    aria-label="Aucune photo disponible"
                />
            )}

            <div className="artisan-card-content">

                <div>
                    <h3>{artisan.nom_entreprise}</h3>

                    <p>
                        {artisan.Metier?.metier} - {artisan.adresse_entreprise}
                    </p>

                    <span>
                        {artisan.Metier?.Categorie?.categorie}
                    </span>
                </div>

                <a
                    href={`/artisans/${artisan.id_artisan}`}
                    className="btn"
                >
                    Voir la fiche
                </a>

            </div>
        </div>
    );
}

export default ArtisanCard;
