const values = [
  {
    title: 'Marca en runtime',
    body: 'El acento sale del branding real del gym vía BrandProvider. Cambia el color y todo el sistema se recolorea.',
  },
  {
    title: 'Accesible por defecto',
    body: 'Trampa de foco en diálogos, teclado en menús y aria correcto en el select. WCAG como línea base.',
  },
  {
    title: 'Solo tokens',
    body: 'Cero hex o px sueltos de color: todo pasa por variables de tema. Claro y oscuro con el mismo código.',
  },
];

export function FeatureGrid() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
      <p className="kicker text-primary">Por qué se siente distinto</p>
      <h2 className="font-display mt-3 max-w-2xl text-2xl tracking-tight text-foreground sm:text-3xl">
        Un sistema, no una colección de piezas sueltas
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <div
            key={v.title}
            className="rounded-lg border border-border bg-card p-6"
          >
            <div className="font-display text-base text-card-foreground">
              {v.title}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {v.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
