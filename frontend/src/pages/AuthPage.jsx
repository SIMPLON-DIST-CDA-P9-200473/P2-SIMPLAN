import './AuthPage.css';

export default function AuthPage() {
  return (
    <main className="auth">
      <div className="connexion__container">
        <form className="connexion__form">
          <div className="connexion__titre">
            <h1>Se connecter</h1>
            <p>Accéder à vos réservation</p>
          </div>

          <div className="connexion__champ">
            <label htmlFor="email">
              Adresse e-mail
              <span className="connexion__requis" aria-hidden="true">
                *
              </span>
            </label>
            <input type="email" id="email" name="email" required />

            <div className="mdp__container">
              <label htmlFor="motdepasse">
                Mot de passe
                <span className="connexion__requis" aria-hidden="true">
                  *
                </span>
              </label>
              <input type="password" id="motdepasse" name="motdepasse" required />
              <a href="/forgotpassword" target="_blank" rel="noopener noreferrer">
                Mot de passe oublié ?
              </a>
            </div>
          </div>
          <button type="submit" className="btn connexion__btn">
            Se connecter
          </button>
        </form>
      </div>

      <div className="inscription__container">
        <form className="inscription__form">
          <div className="inscription__titre">
            <h1>Créer un compte</h1>
            <p>Gratuit, nécessaire pour réserver un créneau</p>
          </div>

          <div className="inscription__champ">
            <div className="nomPrénom">
              <div className="prénom">
                <label htmlFor="prénom">
                  Prénom
                  <span className="inscription__requis" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="prénom" name="prénom" required />
              </div>

              <div className="nom">
                <label htmlFor="nom">
                  Nom
                  <span className="inscription__requis" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="nom" name="nom" required />
              </div>
            </div>
            <label htmlFor="email">
              Adresse e-mail
              <span className="inscription__requis" aria-hidden="true">
                *
              </span>
            </label>
            <input type="email" id="email" name="email" required />

            <label htmlFor="motdepasse">
              Mot de passe
              <span className="inscription__requis" aria-hidden="true">
                *
              </span>
            </label>
            <input type="password" id="motdepasse" name="motdepasse" required />
            <p className="inscription__info">
              • 12 caractères minimmums <br />• Au moins une majuscule, un chiffre et un caractère
              spécial
            </p>
            <div className="inscription__conditions">
              <input type="checkbox" id="conditions" name="conditions" required />
              <label htmlFor="conditions">
                J'accepte les{' '}
                <a href="/conditions" target="_blank" rel="noopener noreferrer">
                  CGU
                </a>{' '}
                et la{' '}
                <a href="/confidentialite" target="_blank" rel="noopener noreferrer">
                  politique de confidentialité
                </a>
                .
              </label>
            </div>
          </div>
          <button type="submit" className="btn inscription__btn">
            Créer mon compte
          </button>
        </form>
      </div>
    </main>
  );
}
