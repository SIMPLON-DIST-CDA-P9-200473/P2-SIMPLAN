import Header from '@/components/Header';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <h1 className="py-10 text-center font-bricolage text-5xl font-extrabold tracking-tight">
          Un terrain, un atelier, un bureau ?
          <br />
          Réserve ton créneau.
        </h1>
      </main>
    </>
  );
}
