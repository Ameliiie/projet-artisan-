import '../styles/Artisans.css';

import ArtisansHero from '../components/ArtisansHero';
import ArtisanCard from '../components/ArtisanCard';

import boulangerImage from '../assets/images/boulanger.jpg';
import toiletteurImage from '../assets/images/toiletteur.jpg';

import { useState } from 'react';
function Artisans() {
    const [noteMinimale, setNoteMinimale] = useState(0);
    const artisans = [
        {
            id: 1,
            name: "Chez Paul",
            job: "Boulanger",
            city: "Lyon",
            rating: 4.3,
            image: boulangerImage
        },
        {
            id: 2,
            name: "Pet's Beauty",
            job: "Toiletteur",
            city: "Lyon",
            rating: 4.1,
            image: toiletteurImage
        },
        {
            id: 3,
            name: "Atelier du Bois",
            job: "Menuisier",
            city: "Lyon",
            rating: 4.8,
            image: boulangerImage
        }
    ];
    return (
        <main>
            <ArtisansHero />

            <nav aria-label="Fil d'Ariane" className="breadcrumb-container">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <a href="/">Accueil</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Tous les artisans
                    </li>
                </ol>
            </nav>

            <section className="artisans-content container">
                <div className="row g-4">

                    {/* Colonne des filtres */}
                    <aside className="col-12 col-md-4 col-lg-3">
                        <div className="artisans-filters">

                            <h2>Filtres</h2>

                            <div className="filter-search">
                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Rechercher un artisan..."
                                    aria-label="Rechercher un artisan"
                                />
                            </div>


                            <div className="filter-group filter-group-divider">
                                <h3>Catégories</h3>

                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" id="services" />
                                    <label className="form-check-label" htmlFor="services">Services</label>
                                </div>

                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" id="fabrication" />
                                    <label className="form-check-label" htmlFor="fabrication">Fabrication</label>
                                </div>

                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" id="alimentation" />
                                    <label className="form-check-label" htmlFor="alimentation">Alimentation</label>
                                </div>

                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" id="batiment" />
                                    <label className="form-check-label" htmlFor="batiment">Bâtiment</label>
                                </div>
                            </div>

                            <div className="filter-group filter-group-divider">
                                <h3>Localisation</h3>

                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Ville ou code postal"
                                    aria-label="Ville ou code postal"
                                />
                            </div>

                            <div className="filter-group">
                                <h3>Note minimale</h3>

                                <div className="filter-stars">
                                    {[1, 2, 3, 4, 5].map((note) => (
                                        <button
                                            key={note}
                                            type="button"
                                            aria-label={`${note} étoile${note > 1 ? 's' : ''}`}
                                            aria-pressed={noteMinimale === note}
                                            onClick={() => setNoteMinimale(note)}
                                            className={note <= noteMinimale ? 'selected' : ''}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="filter-actions">
                                <button type="button" className="btn btn-filter">
                                    Appliquer les filtres
                                </button>

                                <button type="button" className="btn btn-reset">
                                    Réinitialiser
                                </button>
                            </div>

                        </div>
                    </aside>

                    {/* Colonne des résultats */}
                    <div className="col-12 col-md-8 col-lg-9">
                        <div className="artisans-results">

                            <div className="artisans-results-header">
                                <p>12 artisans trouvés</p>

                                <select className="form-select">
                                    <option value="pertinence">Trier par pertinence</option>
                                    <option value="name">Nom</option>
                                    <option value="rating">Meilleures notes</option>
                                </select>
                            </div>

                        </div>

                        <div className="row g-4 mt-2">
                            {artisans.map((artisan) => (
                                <div className="col-12 col-lg-5" key={artisan.id}>
                                    <ArtisanCard artisan={artisan} />
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </main>
    );
}

export default Artisans;