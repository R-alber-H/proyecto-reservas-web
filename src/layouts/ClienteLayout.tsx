import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import NubesColgantes from '../components/NubesColgantes'

export default function ClienteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Navbar />
      <main className="relative flex flex-1 flex-col">
        <NubesColgantes />
        <Outlet />
      </main>
    </div>
  )
}