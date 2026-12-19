const h2 = 'font-bricolage text-2xl font-bold mb-2';
const section = 'mt-4 p-4 shadow-md rounded-2xl flex flex-col h-full';
const mail = 'mailto:contact@simplan.fr';
const afont = 'font-bold mt-auto';

export default function Contact() {
  return (
    <main>
      <article className="item-center mx-auto flex-col justify-center px-60 py-10">
        <span className="rounded-2xl bg-black p-1.5 text-xs font-semibold text-white">CONTACT</span>
        <h1 className="mt-4 font-bricolage text-4xl font-black">Une question ?</h1>
        <p className="mt-2">
          Un souci de réservation, une suggestion, une demande sur tes données : écris-nous, on lit
          tout.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <section className={section + ' bg-[#D4F75C]'} aria-labelledby="editeur">
            <h2 className={h2}>Problème de réservation</h2>
            <p>Date, heure du créneau et ce qui s'est passé.</p>
            <a href={mail} className={afont}>
              Écrire ⇾
            </a>
          </section>
          <section className={section + ' bg-[#BFDCC7]'} aria-labelledby="editeur">
            <h2 className={h2}>Signaler un bug</h2>
            <p>Page concernée et ce qui ne fonctionne pas.</p>
            <a href={mail} className={afont}>
              Écrire ⇾
            </a>
          </section>
          <section className={section + ' bg-[#C9CCF5]'} aria-labelledby="editeur">
            <h2 className={h2}>Exercer mes droits RGPD</h2>
            <p>Ton adresse e-mail et ta demande (accès, correction, suppression).</p>

            <a href={mail} className={afont}>
              Écrire ⇾
            </a>
          </section>
          <section className={section + ' bg-[#F7CBA8]'} aria-labelledby="editeur">
            <h2 className={h2}>Autre question</h2>
            <p>Pose ta question, on te répond au plus vite.</p>

            <a href={mail} className={afont}>
              Écrire ⇾
            </a>
          </section>
        </div>
        <p className="mt-8">
          Ou directement :{' '}
          <a href={mail} className={afont + ' underline'}>
            contact@simplan.fr
          </a>
        </p>
      </article>
    </main>
  );
}

/*
        const contactEmail = '[contact@foodbattle.fr]'
        
        const subjects = [
            'Proposer un plat ou un établissement' => 'Nom du plat, établissement, ville, prix…',
            'Signaler un contenu'                   => 'Lien de la page et ce qui pose problème.',
            'Exercer mes droits RGPD'               => 'Ton nom d’utilisateur et ta demande (accès, correction, suppression).',
            'Autre question'                        => 'Pose ta question, on te répond au plus vite.',
        ]*/
/*
<article class="prose">
    <span class="pill">CONTACT</span>
    <h1 class="prose__title">Une question ?</h1>
    <p class="prose__lead">Une idée de plat, un bug, une demande sur tes données : écris-nous, on lit tout.</p>

    <div class="contact-grid">
        <?php foreach ($subjects as $subject => $hint): ?>
            <a class="contact-card box" href="mailto:<?= h($contactEmail) ?>?subject=<?= rawurlencode('[FoodBattle] ' . $subject) ?>">
                <h2><?= h($subject) ?></h2>
                <p><?= h($hint) ?></p>
                <span class="a-strong">Écrire →</span>
            </a>
       { /*<? php endforeach?>*/
/*</div>

    <p class="prose__updated">Ou directement : <a href="mailto:<?= h($contactEmail) ?>"><?= h($contactEmail) ?></a></p>
</article>*/
