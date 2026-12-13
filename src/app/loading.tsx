export default function Loading() {
  return (
    <main className="roc-route-loading" aria-label="Chargement de la page" role="status">
      <div className="roc-route-loading__hero">
        <span className="roc-route-loading__tag">ROC ALTITUDE / EXPLORER</span>
        <div className="roc-skeleton roc-route-loading__title" />
        <div className="roc-skeleton roc-route-loading__subtitle" />
      </div>
      <div className="roc-route-loading__cards">
        {[0, 1, 2].map((n) => (
          <div className="roc-route-loading__card" key={n}>
            <div className="roc-skeleton roc-route-loading__photo" />
            <div className="roc-skeleton roc-route-loading__caption" />
            <div className="roc-skeleton roc-route-loading__caption short" />
          </div>
        ))}
      </div>
      <span className="sr-only">Préparation des activités…</span>
    </main>
  );
}