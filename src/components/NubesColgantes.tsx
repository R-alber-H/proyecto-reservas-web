const nubes = [
  { posicion: 'left-[4%]', hilo: 'h-10', ancho: 'w-36', color: '#c89b6d' },
  { posicion: 'left-[30%]', hilo: 'h-4', ancho: 'w-24', color: '#f1ede6' },
  { posicion: 'left-1/2 -translate-x-1/2', hilo: 'h-8', ancho: 'w-32', color: '#c89b6d' },
  { posicion: 'right-[28%]', hilo: 'h-14', ancho: 'w-28', color: '#f1ede6' },
  { posicion: 'right-[5%]', hilo: 'h-6', ancho: 'w-40', color: '#c89b6d' },
]

export default function NubesColgantes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-48 lg:block">
      {nubes.map((nube) => (
        <div key={nube.posicion} className={`absolute top-0 flex flex-col items-center ${nube.posicion}`}>
          <div className={`w-px bg-stone-400 ${nube.hilo}`} />
          <svg viewBox="0 0 120 70" className={`-mt-2 drop-shadow-lg ${nube.ancho}`}>
            <path
              fill={nube.color}
              d="M25 65C10 65 3 55 5 45c2-10 12-14 20-12 0-15 12-25 27-23 8 1 14 5 17 12 12-8 30-1 31 14 10 0 17 7 16 16-1 8-8 13-18 13Z"
            />
          </svg>
        </div>
      ))}
    </div>
  )
}