# Gérer la connexion (frontend)

But : toute l'app sait si l'utilisateur est connecté, même après un F5, et bloque les pages selon son niveau d'accès.

## Le principe

Le token est dans un cookie `httpOnly` : le JavaScript ne peut pas le lire, mais le navigateur l'envoie à chaque appel. Pour savoir qui est connecté, le front appelle donc `GET /api/users/me`.

Le résultat est gardé dans le cache de TanStack Query, sous la clé `['me']`. Tous les composants y accèdent avec `useMe()`, sans Context.

| Valeur de `user` | Sens                  |
| ---------------- | --------------------- |
| `undefined`      | on ne sait pas encore |
| `null`           | pas connecté          |
| `{ id, ... }`    | connecté              |

| Niveau             | Accès                                     | Composant         |
| ------------------ | ----------------------------------------- | ----------------- |
| Visiteur           | accueil, terrains, connexion, inscription | aucun             |
| Connecté           | + son profil                              | `RequireAuth`     |
| Connecté + vérifié | + réserver                                | `RequireVerified` |
| Admin              | + pages admin                             | plus tard         |

## Étape 0 : déjà fait

- [x] `src/api/users.js` : `useMe`, `useLogin`, `useLogout`
- [x] `src/components/Layout.jsx` : le header et la page en cours
- [x] `src/components/RequireAuth.jsx` : renvoie vers `/connexion` si personne n'est connecté

## Étape 1 : le Layout autour des pages

- [ ] Remplacer `src/router.jsx` :

```jsx
import { createBrowserRouter } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Inscription from '@/pages/Inscription';
import Connexion from '@/pages/Connexion';
import NotFound from '@/pages/NotFound';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/inscription', element: <Inscription /> },
      { path: '/connexion', element: <Connexion /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
```

- [ ] Dans `src/pages/Home.jsx`, supprimer `<Header />` et son import (le `Layout` l'affiche déjà).

**Test :** le header apparaît une seule fois, sur toutes les pages.

## Étape 2 : le header selon l'état

- [ ] Remplacer `src/components/Header.jsx` :

```jsx
import { Link } from 'react-router-dom';
import { useLogout, useMe } from '@/api/users';
import logo from '@/lib/simplan..svg';

const buttonClass = 'rounded-lg border-2 border-black px-4 py-2 font-semibold text-black';

export default function Header() {
  const { data: user, isPending } = useMe();
  const logout = useLogout();

  return (
    <header className="flex items-center justify-between border-b border-zinc-200 p-6">
      <Link to="/">
        <img src={logo} alt="Simplan" width="120" height="26" />
      </Link>

      {/* Rien pendant le chargement, sinon « Se connecter » clignote à chaque F5 */}
      {!isPending && !user && (
        <Link to="/connexion" className={buttonClass}>
          Se connecter
        </Link>
      )}

      {user && (
        <div className="flex items-center gap-4">
          <span>Bonjour {user.firstName}</span>
          <button
            type="button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
            className={buttonClass}
          >
            Se déconnecter
          </button>
        </div>
      )}
    </header>
  );
}
```

**Test :** « Se connecter » s'affiche, et `/api/users/me` répond 401 dans l'onglet Réseau. C'est normal : personne n'est connecté.

## Étape 3 : le formulaire de connexion

Dans `src/pages/Connexion.jsx` :

- [ ] Ajouter les imports et la logique au début du composant :

```jsx
import { useNavigate } from 'react-router-dom';
import { toErrorMessage } from '@/api/client';
import { useLogin } from '@/api/users';
import './Connexion.css';

export default function Connexion() {
  const login = useLogin();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault(); // empêche le navigateur de recharger la page
    const form = new FormData(event.currentTarget);

    login.mutate(
      { email: form.get('email'), password: form.get('motdepasse') },
      { onSuccess: () => navigate('/') },
    );
  }

  // ... le return ne change pas, sauf les deux points ci-dessous
}
```

`form.get('motdepasse')` lit le champ dont le `name` est `motdepasse`. L'API, elle, attend `password`.

- [ ] Brancher le formulaire :

```jsx
<form className="connexion__form" onSubmit={handleSubmit}>
```

- [ ] Remplacer le bouton, avec l'erreur au-dessus :

```jsx
{
  login.isError && (
    <p role="alert" className="text-sm text-red-600">
      {toErrorMessage(login.error)}
    </p>
  );
}
<button type="submit" className="btn connexion__btn" disabled={login.isPending}>
  Se connecter
</button>;
```

**Test :**

- [ ] mauvais mot de passe : « E-mail ou mot de passe incorrect »
- [ ] bon mot de passe : retour à l'accueil, et le header affiche « Bonjour … »
- [ ] F5 : toujours connecté
- [ ] « Se déconnecter », puis F5 : toujours déconnecté

## Étape 4 : les pages protégées

- [ ] Créer `src/components/RequireVerified.jsx` :

```jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useMe } from '@/api/users';

// À placer dans RequireAuth, qui a déjà attendu la réponse de /me.
export default function RequireVerified() {
  const { data: user } = useMe();

  if (!user?.verificationDate) return <Navigate to="/profil" replace />;

  return <Outlet />;
}
```

- [ ] Créer `src/pages/Profil.jsx` :

```jsx
import { useMe } from '@/api/users';

export default function Profil() {
  const { data: user } = useMe();

  return (
    <main className="p-8">
      <h1 className="font-bricolage text-2xl font-bold">Mon profil</h1>
      <p>
        {user.firstName} {user.lastName}
      </p>
      <p>{user.email}</p>
      {!user.verificationDate && <p>Vérifiez votre e-mail pour pouvoir réserver.</p>}
    </main>
  );
}
```

- [ ] Créer `src/pages/Reserver.jsx` (provisoire) :

```jsx
import { useParams } from 'react-router-dom';

export default function Reserver() {
  const { id } = useParams();

  return (
    <main className="p-8">
      <h1 className="font-bricolage text-2xl font-bold">Réserver</h1>
      <p>Terrain : {id}</p>
    </main>
  );
}
```

- [ ] Remplacer `src/router.jsx` :

```jsx
import { createBrowserRouter } from 'react-router-dom';
import Layout from '@/components/Layout';
import RequireAuth from '@/components/RequireAuth';
import RequireVerified from '@/components/RequireVerified';
import Home from '@/pages/Home';
import Inscription from '@/pages/Inscription';
import Connexion from '@/pages/Connexion';
import Profil from '@/pages/Profil';
import Reserver from '@/pages/Reserver';
import NotFound from '@/pages/NotFound';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      // Tout le monde
      { path: '/', element: <Home /> },
      { path: '/inscription', element: <Inscription /> },
      { path: '/connexion', element: <Connexion /> },

      // Connecté
      {
        element: <RequireAuth />,
        children: [
          { path: '/profil', element: <Profil /> },

          // Connecté ET vérifié
          {
            element: <RequireVerified />,
            children: [{ path: '/terrains/:id/reserver', element: <Reserver /> }],
          },
        ],
      },

      { path: '*', element: <NotFound /> },
    ],
  },
]);
```

- [ ] Dans `src/components/CourtCard.jsx`, importer `Link` et ajouter le lien sous l'adresse :

```jsx
import { Link } from 'react-router-dom';
```

```jsx
<Link to={`/terrains/${court.id}/reserver`} className="mt-3 inline-block font-semibold underline">
  Réserver
</Link>
```

Le lien est visible par tous : ce sont `RequireAuth` et `RequireVerified` qui redirigent.

**Test :** cliquer sur « Réserver » avec chaque type d'utilisateur.

| Utilisateur           | Page affichée |
| --------------------- | ------------- |
| Visiteur              | `/connexion`  |
| Connecté, non vérifié | `/profil`     |
| Connecté et vérifié   | `Reserver`    |

La page `/verifier-email` n'existe pas encore. Pour vérifier un compte : copier le token du mail reçu dans Mailpit (http://localhost:8025), puis envoyer `{ "token": "..." }` à `POST /api/users/verify-email` avec Postman. Recharger ensuite la page.

## Étape 5 : l'inscription

Le backend exige un `username`, et le formulaire n'a pas ce champ : il faut l'ajouter.

- [ ] Ajouter à la fin de `src/api/users.js` :

```js
// Le backend connecte l'utilisateur dès l'inscription (il pose le cookie).
export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post('/users/register', data).then((res) => res.data),
    onSuccess: (user) => queryClient.setQueryData(['me'], user),
  });
}
```

- [ ] Dans `src/pages/Inscription.jsx`, remplacer les imports et le `handleSubmit` actuel :

```jsx
import { useNavigate } from 'react-router-dom';
import { toErrorMessage } from '@/api/client';
import { useRegister } from '@/api/users';
import './Inscription.css';

export default function Inscription() {
  const register = useRegister();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    register.mutate(
      {
        username: form.get('username'),
        email: form.get('email'),
        password: form.get('motdepasse'),
        firstName: form.get('prénom'),
        lastName: form.get('nom'),
      },
      { onSuccess: () => navigate('/profil') },
    );
  }

  // ... le return ne change pas, sauf les points ci-dessous
}
```

- [ ] Brancher le formulaire :

```jsx
<form className="inscription__form" onSubmit={handleSubmit}>
```

- [ ] Ajouter le pseudo, juste avant le champ e-mail :

```jsx
<label htmlFor="username">
  Pseudo
  <span className="inscription__requis" aria-hidden="true">
    *
  </span>
</label>
<input type="text" id="username" name="username" minLength={3} maxLength={30} required />
```

- [ ] Remplacer le bouton, avec l'erreur au-dessus :

```jsx
{
  register.isError && (
    <p role="alert" className="text-sm text-red-600">
      {toErrorMessage(register.error)}
    </p>
  );
}
<button type="submit" className="btn inscription__btn" disabled={register.isPending}>
  Créer mon compte
</button>;
```

- [ ] Choisir la règle du mot de passe : la page annonce 12 caractères, une majuscule, un chiffre et un caractère spécial, mais le backend accepte 8 caractères sans autre règle.

**Test :** un nouveau compte arrive connecté sur `/profil`, avec le message « Vérifiez votre e-mail ». Le même e-mail une deuxième fois affiche « Cet e-mail est déjà utilisé ».

## Étape 6 : protéger les réservations côté backend

Les composants `Require...` évitent d'afficher une page, mais ne protègent pas les données : sans cette étape, n'importe qui peut réserver avec Postman. À voir avec la personne qui s'occupe du module.

- [ ] Dans `backend/src/modules/reservations/reservations.routes.js` :

```js
import { requireAuth, requireVerified } from '../../middlewares/auth.js';

reservationsRouter.post('/', requireAuth, requireVerified, createReservationHandler);
```

- [ ] Ne plus accepter `userId` dans le body : on pourrait réserver au nom de quelqu'un d'autre. Le retirer de `reservationInputSchema`, et le prendre dans `req.user` :

```js
export async function createReservationHandler(req, res) {
  const data = reservationInputSchema.parse(req.body);
  res.status(201).json(await createReservation({ ...data, userId: req.user.id }));
}
```

- [ ] Protéger aussi les autres routes : `requireAuth`, puis vérifier que la réservation appartient à l'utilisateur ou qu'il est admin.

## Plus tard

- [ ] Page `/verifier-email` et bouton pour renvoyer le lien
- [ ] Pages « mot de passe oublié » et « nouveau mot de passe »
- [ ] Admin : `requireAdmin` côté backend, `RequireAdmin` côté front
