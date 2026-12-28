
import '../styles/Home.css';

import ArtisanCard from '../components/ArtisanCard';
import { getAllArtisans } from '../services/artisanService';

import heroImage from '../assets/images/hero.home.jpg';

import { useState, useEffect } from 'react';

function Home() {
    const [artisans, setArtisans] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    // Récupération des artisans depuis le BACK
    useEffect(() => {
        getAllArtisans({ page: 1, limit: 4 })
            .then(data => {
                setArtisans(data.artisans);
            })
            .catch(error => {
                console.error(
                    'Erreur lors de la récupération des artisans :',
                    error
                );
                setErreur('Impossible de charger les artisans.');
            })
            .finally(() => {
                setChargement(false);
            });
    }, []);

    return (
        <main className="home">

            {/* BANNIÈRE D'ACCUEIL */}
            <section className="hero py-4">
                <div className="container">
                    <div className="row align-items-center g-4">

                        <div className="col-12 col-md-6">

                            <h1 className="hero-title fw-bold mb-4">
                                Les bons artisans,
                                <br />
                                près de chez vous.
                            </h1>

                            <p className="hero-description mb-4">
                                Trouvez le professionnel qu'il vous faut
                                pour donner vie à vos projets.
                            </p>

                            <form
                                className="hero-search d-flex align-items-center"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                }}
                            >
                                <input
                                    type="search"
                                    className="form-control border-0"
                                    placeholder="Rechercher un artisan..."
                                    aria-label="Rechercher un artisan"
                                />

                                <button
                                    type="submit"
                                    className="btn"
                                    aria-label="Rechercher"
                                >
                                    ⌕
                                </button>
                            </form>

                        </div>

                        {/* Image principale */}
                        <div className="col-12 col-md-6">
                            <div className="hero-image">
                                <img
                                    src={heroImage}
                                    alt="Un artisan travaillant dans son atelier"
                                    className="img-fluid"
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ARTISANS À DÉCOUVRIR */}
            <section className="artisans-discover py-5">

                <div className="container">

                    <h2 className="text-center mb-5">
                        Des artisans à découvrir
                    </h2>

                    <div className="row g-4">

                        {chargement ? (

                            <p>Chargement des artisans...</p>

                        ) : erreur ? (

                            <p role="alert">{erreur}</p>

                        ) : artisans.length > 0 ? (

                            artisans.map((artisan) => (
                                <div
                                    className="col-12 col-md-6 col-lg-4"
                                    key={artisan.id_artisan}
                                >
                                    <ArtisanCard artisan={artisan} />
                                </div>
                            ))

                        ) : (

                            <p>Aucun artisan à découvrir pour le moment.</p>

                        )}

                    </div>

                    <div className="text-center mt-4">
                        <a
                            href="/artisans"
                            className="btn btn-discover w-100"
                        >
                            Découvrir tous les artisans
                        </a>
                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;
