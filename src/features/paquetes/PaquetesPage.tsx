const paquetes = [
  { nombre: 'Básico', precio: 690, incluye: ['15 invitados', '3 horas', 'Decoración simple'] },
  { nombre: 'Super Party VIP', precio: 1190, incluye: ['25 invitados', '4 horas', 'Decoración, pastel y coordinación'], destacado: true },
  { nombre: 'Premium', precio: 1790, incluye: ['40 invitados', '5 horas', 'Todo incluido y animador'] },
]

export default function PaquetesPage() {
  return (
    <section className="relative flex flex-1 flex-col items-center justify-center px-8 pb-10 pt-48">
      <h1 className="text-4xl font-extrabold text-primary">Elige tu paquete</h1>

      <div className="mt-10 grid w-full max-w-5xl items-center gap-8 md:grid-cols-3">
        {paquetes.map((p) => (
          <article
            key={p.nombre}
            className={`rounded-2xl bg-white p-6 shadow-xl ${p.destacado ? 'border-2 border-accent md:scale-105' : ''}`}
          >
            <h2 className="text-xl font-bold text-primary">{p.nombre}</h2>
            <p className="mt-2 text-4xl font-extrabold text-primary">S/ {p.precio}</p>
            <ul className="mt-4 space-y-2 text-slate-600">
              {p.incluye.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
            <button className="mt-6 w-full cursor-pointer rounded-lg bg-primary py-3 font-bold text-white">
              Elegir
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}