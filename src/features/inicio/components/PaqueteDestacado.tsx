const incluye = ['Decoración y mesa principal', 'Pastel y dulces', 'Coordinación del evento']

export default function PaqueteDestacado() {
  return (
    <article className="rounded-2xl bg-white p-6 shadow-xl">
      <p className="text-sm font-bold uppercase text-accent">Paquete destacado</p>
      <h2 className="mt-2 text-2xl font-bold text-primary">Super Party VIP</h2>
      <p className="mt-2 text-4xl font-extrabold text-primary">S/ 1,190</p>
      <ul className="mt-4 space-y-2 text-slate-600">
        {incluye.map((item) => (
          <li key={item}>✓ {item}</li>
        ))}
      </ul>
    </article>
  )
}