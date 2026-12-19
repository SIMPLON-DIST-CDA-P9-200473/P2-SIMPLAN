import { Link } from 'react-router-dom';

const h2 = 'font-bricolage text-2xl font-bold mb-2';
const section = 'mt-4 p-4 shadow-md rounded-2xl';
const LAST_UPDATE = '18/12/2026';
const td = 'px-3 py-4 text-left border-b-1';

export default function Privacy() {
  return (
    <article className="item-center mx-auto flex-col justify-center px-60 py-10">
      <span className="rounded-2xl bg-black p-1.5 text-xs font-semibold text-white">RGPD</span>
      <h1 className="mt-4 font-bricolage text-4xl font-black">Confidentialité</h1>
      <p className="prose__lead">
        On collecte le strict nécessaire pour faire fonctionner ton compte et tes réservations. Pas
        de publicité, pas de revente, pas de traceur.
      </p>

      <section className={section + ' bg-black text-white'} aria-labelledby="responsable">
        <h2 className={h2}>Responsable du traitement</h2>
        <p>
          L'équipe projet Simplan (Baris, Enzo et Liamine), joignable via la{' '}
          <Link to="/contact" className="font-bold">
            page Contact
          </Link>
          .
        </p>
      </section>

      <section className={section + ' bg-white'} aria-labelledby="collecte">
        <h2 className={h2}>Données collectées</h2>
        <div className="w-full overflow-x-auto">
          <table className="shadow-base mx-0 mt-1 mb-0 border-separate border-spacing-0 text-base">
            <thead>
              <tr>
                <th className={td} scope="col">
                  Donnée
                </th>
                <th className={td} scope="col">
                  Pourquoi
                </th>
                <th className={td} scope="col">
                  Base légale
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Prénom, nom, adresse e-mail</td>
                <td className={td}>
                  Créer et identifier ton compte, te confirmer tes réservations
                </td>
                <td className={td}>Exécution du service (art. 6.1.b RGPD)</td>
              </tr>
              <tr>
                <td className={td}>Mot de passe</td>
                <td className={td}>
                  Te connecter. Il est transformé de façon <strong>irréversible</strong> (hachage)
                  avant d'être stocké : personne ne peut le relire, pas même nous.
                </td>
                <td className={td}>Exécution du service</td>
              </tr>
              <tr>
                <td className={td}>
                  Tes réservations (terrain, date, créneau horaire, date de réservation)
                </td>
                <td className={td}>
                  Bloquer le créneau à ton nom, éviter les doubles réservations, afficher ton
                  historique
                </td>
                <td className={td}>Exécution du service</td>
              </tr>
              <tr>
                <td className={td + ' border-none'}>
                  Rôle du compte (utilisateur ou administrateur)
                </td>
                <td className={td + ' border-none'}>Donner accès aux bonnes fonctionnalités</td>
                <td className={td + ' border-none'}>Exécution du service</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={section + ' bg-[#D4F75C]'} aria-labelledby="cookies">
        <h2 className={h2}>Cookies</h2>
        <p>
          Le site utilise un seul jeton de connexion, qui garde ta session ouverte et sécurise
          l'accès à ton compte. Il est <strong>strictement nécessaire</strong> au fonctionnement du
          site, donc il ne demande pas ton consentement. Il expire automatiquement après [durée] ou
          quand tu te déconnectes.
        </p>
        <p className="mt-4">
          Aucun cookie publicitaire ni outil de mesure d'audience n'est utilisé.
        </p>
      </section>

      <section className={section + ' bg-[#BFDCC7]'} aria-labelledby="tiers">
        <h2 className={h2}>Services tiers</h2>
        <p>
          Pour afficher la police [nom de la police], ton navigateur contacte les serveurs de
          [Google Fonts] et de [Pexels]. Ces serveurs reçoivent ton adresse IP. Aucune autre donnée
          ne leur est transmise.
        </p>
      </section>

      <section className={section + ' bg-[#C9CCF5]'} aria-labelledby="duree">
        <h2 className={h2}>Durée de conservation</h2>
        <p>
          Tes données sont conservées tant que ton compte existe. Si tu ne te connectes pas pendant
          3 ans, ton compte et tes données sont supprimés automatiquement. Tes réservations passées
          sont supprimées avec ton compte.
        </p>
      </section>

      <section className={section + ' bg-[#F7CBA8]'} aria-labelledby="droits">
        <h2 className={h2}>Tes droits</h2>
        <p>
          Tu peux à tout moment <strong>accéder</strong> à tes données, les{' '}
          <strong>corriger</strong>, les <strong>supprimer</strong>, t'opposer à leur traitement ou
          les récupérer dans un format lisible (articles 15 à 21 du RGPD). Écris-nous via la{' '}
          <Link to="/contact" className="font-bold">
            {' '}
            page Contact
          </Link>
          .
        </p>
        <p className="mt-4">
          Si tu estimes que tes droits ne sont pas respectés, tu peux adresser une réclamation à la{' '}
          <a href="https://www.cnil.fr/fr/plaintes" rel="noopener" className="underline">
            CNIL
          </a>
          .
        </p>
      </section>

      <p className="mt-8 text-sm">Dernière mise à jour : {LAST_UPDATE}.</p>
    </article>
  );
}
