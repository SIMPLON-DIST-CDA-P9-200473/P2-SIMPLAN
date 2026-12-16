import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import './Connexion.css';

export default function Connexion() {
  return (
    <main className="connexion">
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
              <a href="/mdp" target="_blank" rel="noopener noreferrer">
                Mot de passe oublié ?
              </a>
            </div>
          </div>
          <button type="submit" className="btn connexion__btn">
            Se connecter
          </button>
        </form>
      </div>
    </main>
  );
}
