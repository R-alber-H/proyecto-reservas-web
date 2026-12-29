const contacto = [
  { dato: 'Teléfono', valor: '999 999 999' },
  { dato: 'Correo', valor: 'contacto@happyland.pe' },
  { dato: 'Dirección', valor: 'Av. Ejemplo 123, Lima' },
  { dato: 'Horario', valor: 'Lunes a sábado, 9 a. m. a 6 p. m.' },
]

export default function NosotrosPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-8 pb-10 pt-48 text-center">
      <h1 className="text-4xl font-extrabold text-primary">
        Somos <span className="text-accent">HappyLand</span>
      </h1>
      <p className="mt-4 max-w-xl text-slate-600">
        Organizamos cumpleaños y fiestas para que disfrutes en familia sin preocuparte por los detalles.
      </p>

      <dl className="mt-10 grid w-full max-w-3xl gap-6 sm:grid-cols-2">
        {contacto.map(({ dato, valor }) => (
          <div key={dato} className="rounded-2xl p-6 shadow-lg">
            <dt className="text-sm font-bold uppercase text-accent">{dato}</dt>
            <dd className="mt-1 font-bold text-primary">{valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}