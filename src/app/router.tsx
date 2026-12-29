import { createBrowserRouter } from "react-router";
import ClienteLayout from "../layouts/ClienteLayout";
import InicioPage from "../features/inicio/InicioPage";
import PaquetesPage from "../features/paquetes/PaquetesPage";
import NosotrosPage from "../features/nosotros/NosotrosPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ClienteLayout />,
    children: [
      { index: true, element: <InicioPage /> },
      { path: "paquetes", element: <PaquetesPage /> },
      { path: "nosotros", element: <NosotrosPage /> },
    ],
  },
]);
