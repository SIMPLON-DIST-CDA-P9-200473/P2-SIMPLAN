import Header from '@/components/Header';
import CourtCard from '@/components/CourtCard';
import { useCourts } from '@/api/courts';

export default function Home() {
  const { data: courts = [], isPending, isError } = useCourts();

  return (
    <>
      <Header />
      <main>
        <h1 className="py-10 text-center font-bricolage text-5xl font-extrabold tracking-tight">
          Un terrain dispo ?
          <br />
          Réserve ton créneau !
        </h1>
        <section className="mx-auto w-[1280px] p-8">
          <h2 className="mb-6 font-bricolage text-2xl font-bold">Encore libre aujourd'hui</h2>

          {isPending ? (
            <p>Chargement des terrains…</p>
          ) : isError ? (
            <p role="alert">Impossible de charger les terrains.</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courts.map((court) => (
                <CourtCard key={court.id} court={court} />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
