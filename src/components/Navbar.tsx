import { Link, NavLink } from 'react-router'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/paquetes', texto: 'Paquetes' },
  { to: '/tematicas', texto: 'Temáticas' },
  { to: '/mis-reservas', texto: 'Mis reservas' },
]

export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-8 py-5">
      <Link to="/" className="text-xl font-extrabold tracking-widest text-primary">
        HAPPYLAND
      </Link>

      <nav className="hidden gap-8 md:flex">
        {enlaces.map(({ to, texto }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `border-b-2 pb-1 font-bold ${
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-slate-600 hover:text-primary'
              }`
            }
          >
            {texto}
          </NavLink>
        ))}
      </nav>

      <button className="cursor-pointer rounded-lg bg-primary px-6 py-2 font-bold text-white">
        Ingresar
      </button>
    </header>
  )
}