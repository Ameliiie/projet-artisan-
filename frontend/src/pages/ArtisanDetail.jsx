
import '../styles/ArtisanDetail.css';
import boulangerImage from '../assets/images/boulanger.jpg';

import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getArtisanById } from '../services/artisanService';

function ArtisanDetail() {
    const { id } = useParams();

    const [artisan, setArtisan] = useState(null);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        setChargement(true);
        setErreur(null);

        getArtisanById(id)
            .then(data => {
                setArtisan(data);
            })
            .catch(error => {
                console.error('Erreur fiche artisan :', error);
                setErreur(error.message);
            })
            .finally(() => {
                setChargement(false);
            });

    }, [id]);

    if (chargement) {
        return <p>Chargement de la fiche artisan...</p>;
    }

    if (erreur) {
        return <p role="alert">{erreur}</p>;
    }

    if (!artisan) {
        return <p>Artisan introuvable.</p>;
    }

    return (
        <main>

            <Link to="/artisans" className="btn-back">
                Retour à la liste
            </Link>

            <div className="artisan-detail-container">

                <section className="artisan-presentation">

                    <div className="artisan-photo">
                        <img
                            src={artisan.photo || boulangerImage}
                            alt={artisan.nom_entreprise}
                        />
                    </div>

                    <div className="artisan-informations">

                        <h1>{artisan.nom_entreprise}</h1>

                        <p className="artisan-job">
                            {artisan.Metier?.metier}
                        </p>

                        <p className="artisan-city">
                            {artisan.adresse_entreprise}
                        </p>

                        {artisan.site_web && (
                            <a
                                href={artisan.site_web}
                                className="artisan-website"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Site web
                            </a>
                        )}

                        <section className="artisan-actions">

                            <button type="button" className="btn-contact">
                                Contacter cet artisan
                            </button>

                            <button type="button" className="btn-favorite">
                                ♡ Ajouter aux favoris
                            </button>

                        </section>

                    </div>

                </section>

                <section className="artisan-about">

                    <h2>À propos de cet artisan</h2>

                    <p>
                        {artisan.description || 'Aucune description disponible.'}
                    </p>

                </section>

            </div>

        </main>
    );
}

export default ArtisanDetail;
