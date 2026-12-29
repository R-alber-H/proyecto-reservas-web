import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useOutlet } from 'react-router'
import Navbar from '../components/Navbar'
import NubesColgantes from '../components/NubesColgantes'

export default function ClienteLayout() {
  const { pathname } = useLocation()
  const pagina = useOutlet()

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Navbar />
     <main className="relative flex flex-1 flex-col overflow-clip">
        <NubesColgantes />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            className="flex flex-1 flex-col"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1 }}
          >
            {pagina}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}