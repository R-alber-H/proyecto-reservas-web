import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'

export default function ClienteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}