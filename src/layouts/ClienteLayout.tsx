import { Outlet } from 'react-router'

export default function ClienteLayout() {
  return (
    <div className="min-h-screen">
      <header className="p-4 font-bold">HAPPYLAND</header>
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  )
}