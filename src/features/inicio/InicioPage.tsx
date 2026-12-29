import NubesColgantes from './components/NubesColgantes'
import PaqueteDestacado from './components/PaqueteDestacado'

export default function InicioPage() {
  return (
    <section className="relative grid flex-1 items-center gap-8 px-8 pt-24 lg:grid-cols-[1fr_1.1fr_1fr] lg:px-16 xl:px-24">
      <NubesColgantes />

      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-accent">
          Celebraciones a medida · Perú
        </p>
        <h1 className="mt-4 text-5xl font-extrabold leading-tight text-primary xl:text-7xl">
          Celebra tu <span className="block text-accent">Momento</span>
          <span className="block font-script font-semibold text-accent">a tu manera</span>
        </h1>
        <p className="mt-6 max-w-sm text-slate-600">
          Cotiza y reserva tu cumpleaños con precios claros en soles.
        </p>
        <button className="mt-6 cursor-pointer rounded-lg bg-primary px-8 py-3 font-bold text-white">
          Cotizar mi fiesta →
        </button>
      </div>

      <div className="relative flex justify-center self-end">
        <div className="absolute inset-x-8 top-1/4 h-1/2 -rotate-12 rounded-full bg-blue-100" />
        <img
          src="/img/portada.png"
          alt="Niño sosteniendo globos de colores"
          className="relative h-[68vh] w-full object-contain object-bottom"
        />
      </div>

      <div className="w-full max-w-sm justify-self-end">
        <PaqueteDestacado />
      </div>
    </section>
  )
}