import '../styles/ArtisanDetail.css';
import boulangerImage from '../assets/images/boulanger.jpg';

function ArtisanDetail() {
    return (
        <main>

            <a href="/artisans" className="btn-back">
                Retour à la liste
            </a>

            <div className="artisan-detail-container">
                <section className="artisan-presentation">

                    <div className="artisan-photo">
                        <img src={boulangerImage} alt="Artisan boulanger au travail" />
                    </div>

                    <div className="artisan-informations">
                        <h1>Nom de l'entreprise</h1>
                        <p className="artisan-job">Métier de l'artisan</p>
                        <p className="artisan-city">Ville</p>

                        <div className="artisan-rating">
                            ⭐ 4.8 / 5
                        </div>

                        <a href="#" className="artisan-website">
                            Site web :
                        </a>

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
                        Découvrez le savoir-faire et l'histoire de cet artisan.
                        Présentation de son activité, de son expérience et de ses spécialités.
                    </p>
                </section>

            </div>

        </main>
    );
}

export default ArtisanDetail;