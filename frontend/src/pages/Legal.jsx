import { Link } from 'react-router-dom';

const LAST_UPDATE = '18/12/2026';

const h2 = 'font-bricolage text-2xl font-bold mb-2';
const section = 'mt-4 p-4 shadow-md rounded-2xl';

export default function Legal() {
  return (
    <article className="item-center mx-auto flex-col justify-center px-60 py-10">
      <span className="rounded-2xl bg-black p-1.5 text-xs font-semibold text-white">
        INFORMATIONS LÉGALES
      </span>
      <h1 className="mt-4 font-bricolage text-4xl font-black">Mentions légales</h1>
      <p className="mt-2">
        Simplan est une application de réservation de terrains sportifs, développée dans le cadre
        d’un <strong>projet pédagogique</strong> de la formation Concepteur Développeur
        d’Applications (Simplon). Les clubs et terrains présentés sont fictifs.
      </p>

      <section className={section + ' bg-[#D4F75C]'} aria-labelledby="editeur">
        <h2 className={h2}>Éditeur du site</h2>
        <p>
          Simplan est édité par Enzo Gohard, Baris Gunay et Liamine Djellali, apprenants de la
          formation Concepteur Développeur d’Applications (spécialisation éco-conception) dispensée
          par Simplon. Simplan n’est pas une société et n’a aucune activité commerciale.
        </p>
        <p className="mt-2">
          <span className="font-bold">Directeurs de la publication :</span> Enzo, Baris & Liamine.
        </p>
        <p className="mt-2">
          Contact :{' '}
          <Link to="/contact" className="font-bold underline">
            formulaire de contact
          </Link>
          .
        </p>
      </section>

      <section className={section + ' bg-[#BFDCC7]'} aria-labelledby="hebergeur">
        <h2 className={h2}>Hébergement</h2>
        <p>
          L’application n’est pas publiée sur Internet. Elle fonctionne uniquement en environnement
          local (conteneurs Docker sur les postes de l’équipe).
        </p>
        <p>
          En cas de mise en ligne, cette rubrique indiquera le nom, la dénomination ou raison
          sociale, l’adresse et le numéro de téléphone de l’hébergeur, conformément à l’article 6 de
          la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN).
        </p>
      </section>

      <section className={section + ' bg-[#C9CCF5]'} aria-labelledby="reservations">
        <h2 className={h2}>Réservations</h2>
        <p>
          Les réservations effectuées sur Simplan sont des données de démonstration. Elles n’ont
          aucune valeur contractuelle, n’engagent aucun établissement réel et ne donnent lieu à
          aucun paiement.
        </p>
      </section>

      <section className={section + ' bg-[#F7CBA8]'} aria-labelledby="propriete">
        <h2 className={h2}>Propriété intellectuelle</h2>
        <p>
          Le nom Simplan, le logo, la charte graphique et le code source ont été créés par l’équipe
          projet.
        </p>
        {/* À garder uniquement si ces ressources sont réellement utilisées */}
        <p>
          Les photographies d’illustration proviennent de{' '}
          <a
            href="https://www.pexels.com/fr-fr/license/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline"
          >
            Pexels
          </a>{' '}
          et sont utilisées selon leur licence. Les polices Bricolage Grotesque et Inter sont
          distribuées sous licence SIL Open Font License 1.1.
        </p>
      </section>

      <section className={section + ' bg-black text-white'} aria-labelledby="donnees">
        <h2 className={h2}>Données personnelles</h2>
        <p>
          Les données nécessaires au fonctionnement du service (compte utilisateur et réservations)
          sont traitées comme décrit dans la{' '}
          <Link to="/privacy" className="font-bold underline">
            politique de confidentialité (RGPD)
          </Link>
          .
        </p>
      </section>

      <p className="mt-8 text-sm">Dernière mise à jour : {LAST_UPDATE}.</p>
    </article>
  );
}
