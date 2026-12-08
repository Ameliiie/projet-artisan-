import '../styles/ArtisanCard.css';

function ArtisanCard({ artisan }) {
    return (
        <div className="artisan-card">

            <img
                src={artisan.image}
                alt={artisan.name}
                className="img-fluid"
            />

            <div className="artisan-card-content">

                <div>
                    <h3>{artisan.name}</h3>
                    <p>{artisan.job} - {artisan.city}</p>
                    <span>⭐ {artisan.rating}</span>
                </div>

                <a
                    href={`/artisans/${artisan.id}`}
                    className="btn"
                >
                    Voir la fiche
                </a>

            </div>
        </div>
    );
}

export default ArtisanCard;
