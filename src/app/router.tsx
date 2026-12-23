import { createBrowserRouter } from 'react-router'
import ClienteLayout from '../layouts/ClienteLayout'
import InicioPage from '../features/inicio/InicioPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ClienteLayout />,
    children: [{ index: true, element: <InicioPage /> }],
  },
])