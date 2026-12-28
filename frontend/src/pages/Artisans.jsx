
import '../styles/Artisans.css';

import ArtisansHero from '../components/ArtisansHero';
import ArtisanCard from '../components/ArtisanCard';

import { getAllArtisans } from '../services/artisanService';
import { getAllCategories } from '../services/categorieService';
import { getAllMetiers } from '../services/metierService';

import { useState, useEffect } from 'react';

function Artisans() {
    const [noteMinimale, setNoteMinimale] = useState(0);
    const [artisans, setArtisans] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    const [categories, setCategories] = useState([]);
    const [categorieSelectionnee, setCategorieSelectionnee] = useState([]);

    const [metiers, setMetiers] = useState([]);
    const [metierSelectionne, setMetierSelectionne] = useState([]);

    const [recherche, setRecherche] = useState('');
    const [localisation, setLocalisation] = useState('');

    const [filtresAppliques, setFiltresAppliques] = useState({
        categories: [],
        metier: [],
        recherche: '',
        localisation: ''
    });

    const [tri, setTri] = useState('pertinence');

    // Pagination
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        totalArtisans: 0,
        totalPages: 0,
        pageActuelle: 1
    });

    // Récupération des artisans depuis le BACK
    useEffect(() => {
        setChargement(true);
        setErreur(null);

        getAllArtisans({
            ...filtresAppliques,
            page,
            limit: 10
        })
            .then(data => {
                setArtisans(data.artisans);

                setPagination({
                    totalArtisans: data.totalArtisans,
                    totalPages: data.totalPages,
                    pageActuelle: data.pageActuelle
                });
            })
            .catch(error => {
                console.error(
                    'Erreur lors de la récupération des artisans :',
                    error
                );
                setErreur(
                    'Impossible de récupérer les artisans. Veuillez réessayer plus tard.'
                );
            })
            .finally(() => {
                setChargement(false);
            });

    }, [filtresAppliques, page]);

    // Récupération des catégories
    useEffect(() => {
        getAllCategories()
            .then(data => {
                setCategories(data);
                console.log('Catégories récupérées :', data);
            })
            .catch(error => {
                console.error(
                    'Erreur lors de la récupération des catégories :',
                    error
                );
            });
    }, []);

    // Récupération des métiers
    useEffect(() => {
        getAllMetiers()
            .then(data => {
                setMetiers(data);
                console.log('Métiers récupérés :', data);
            })
            .catch(error => {
                console.error(
                    'Erreur lors de la récupération des métiers :',
                    error
                );
            });
    }, []);

    // Tri des artisans par nom
    const artisansTries = [...artisans].sort((a, b) => {
        if (tri === 'name') {
            return a.nom_entreprise.localeCompare(b.nom_entreprise);
        }

        return 0;
    });

    return (
        <main>
            <ArtisansHero />

            {/* Fil d'Ariane */}
            <nav aria-label="Fil d'Ariane" className="breadcrumb-container">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <a href="/">Accueil</a>
                    </li>

                    <li
                        className="breadcrumb-item active"
                        aria-current="page"
                    >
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

                            {/* Recherche par nom d'entreprise */}
                            <div className="filter-search">
                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Rechercher un artisan..."
                                    aria-label="Rechercher un artisan"
                                    value={recherche}
                                    onChange={(e) => setRecherche(e.target.value)}
                                />
                            </div>

                            {/* Catégories */}
                            <div className="filter-group filter-group-divider">
                                <h3>Catégories</h3>

                                {categories.map((categorie) => (
                                    <div
                                        className="form-check"
                                        key={categorie.id_categorie}
                                    >
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id={`categorie-${categorie.id_categorie}`}
                                            checked={categorieSelectionnee.includes(
                                                categorie.id_categorie
                                            )}
                                            onChange={() => {
                                                setCategorieSelectionnee(
                                                    (prevCategories) =>
                                                        prevCategories.includes(
                                                            categorie.id_categorie
                                                        )
                                                            ? prevCategories.filter(
                                                                id => id !== categorie.id_categorie
                                                            )
                                                            : [
                                                                ...prevCategories,
                                                                categorie.id_categorie
                                                            ]
                                                );
                                            }}
                                        />

                                        <label
                                            className="form-check-label"
                                            htmlFor={`categorie-${categorie.id_categorie}`}
                                        >
                                            {categorie.categorie}
                                        </label>
                                    </div>
                                ))}
                            </div>

                            {/* Métiers */}
                            <div className="filter-group filter-group-divider">
                                <h3>Métiers</h3>

                                {metiers.map((metier) => (
                                    <div
                                        className="form-check"
                                        key={metier.id_metier}
                                    >
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id={`metier-${metier.id_metier}`}
                                            checked={metierSelectionne.includes(
                                                metier.id_metier
                                            )}
                                            onChange={() => {
                                                setMetierSelectionne(
                                                    (prevMetiers) =>
                                                        prevMetiers.includes(
                                                            metier.id_metier
                                                        )
                                                            ? prevMetiers.filter(
                                                                id => id !== metier.id_metier
                                                            )
                                                            : [
                                                                ...prevMetiers,
                                                                metier.id_metier
                                                            ]
                                                );
                                            }}
                                        />

                                        <label
                                            className="form-check-label"
                                            htmlFor={`metier-${metier.id_metier}`}
                                        >
                                            {metier.metier}
                                        </label>
                                    </div>
                                ))}
                            </div>

                            {/* Localisation */}
                            <div className="filter-group filter-group-divider">
                                <h3>Localisation</h3>

                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Ville ou code postal"
                                    aria-label="Ville ou code postal"
                                    value={localisation}
                                    onChange={(e) => setLocalisation(e.target.value)}
                                />
                            </div>

                            {/* Note minimale */}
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
                                            className={
                                                note <= noteMinimale ? 'selected' : ''
                                            }
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Boutons des filtres */}
                            <div className="filter-actions">

                                <button
                                    type="button"
                                    className="btn btn-filter"
                                    onClick={() => {
                                        setPage(1);

                                        setFiltresAppliques({
                                            categories: categorieSelectionnee,
                                            metier: metierSelectionne,
                                            recherche,
                                            localisation
                                        });
                                    }}
                                >
                                    Appliquer les filtres
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-reset"
                                    onClick={() => {
                                        setCategorieSelectionnee([]);
                                        setMetierSelectionne([]);
                                        setRecherche('');
                                        setLocalisation('');
                                        setNoteMinimale(0);
                                        setPage(1);

                                        setFiltresAppliques({
                                            categories: [],
                                            metier: [],
                                            recherche: '',
                                            localisation: ''
                                        });
                                    }}
                                >
                                    Réinitialiser
                                </button>

                            </div>
                        </div>
                    </aside>

                    {/* Colonne des résultats */}
                    <div className="col-12 col-md-8 col-lg-9">

                        <div className="artisans-results">

                            <div className="artisans-results-header">
                                <p>
                                    {pagination.totalArtisans} artisans trouvés
                                </p>

                                <select
                                    className="form-select"
                                    value={tri}
                                    onChange={(e) => setTri(e.target.value)}
                                >
                                    <option value="pertinence">
                                        Trier par pertinence
                                    </option>

                                    <option value="name">
                                        Nom (A à Z)
                                    </option>
                                </select>
                            </div>
                        </div>

                        {/* Liste des artisans */}
                        <div className="row g-4 mt-2">

                            {chargement ? (
                                <p>Chargement des artisans...</p>

                            ) : erreur ? (
                                <p role="alert">{erreur}</p>

                            ) : artisansTries.length > 0 ? (

                                artisansTries.map((artisan) => (
                                    <div
                                        className="col-12 col-lg-5"
                                        key={artisan.id_artisan}
                                    >
                                        <ArtisanCard artisan={artisan} />
                                    </div>
                                ))

                            ) : (

                                <p>Aucun artisan trouvé.</p>

                            )}

                        </div>

                        {/* Pagination */}
                        {!chargement && !erreur && pagination.totalPages > 1 && (
                            <nav
                                className="artisans-pagination"
                                aria-label="Pagination des artisans"
                            >
                                <button
                                    type="button"
                                    disabled={page === 1}
                                    onClick={() => setPage(prev => prev - 1)}
                                >
                                    Précédent
                                </button>

                                <span>
                                    Page {pagination.pageActuelle} sur {pagination.totalPages}
                                </span>

                                <button
                                    type="button"
                                    disabled={page === pagination.totalPages}
                                    onClick={() => setPage(prev => prev + 1)}
                                >
                                    Suivant
                                </button>
                            </nav>
                        )}

                    </div>
                </div>
            </section>
        </main>
    );
}

export default Artisans;

