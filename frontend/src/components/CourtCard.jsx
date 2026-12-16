export default function CourtCard({ court }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      <div className="relative h-36 bg-lime-200">
        {court.imageUrl ? (
          <img
            src={court.imageUrl}
            alt={court.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-700">
            Image indisponible
          </div>
        )}

        <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-medium">
          {court.type}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-semibold">{court.name}</h3>
        <p className="mt-1 text-sm text-zinc-600">{court.address}</p>
      </div>
    </article>
  );
}
