import { createBrowserRouter } from "react-router-dom";

import { SiteLayout } from "./layouts/SiteLayout";

export const router = createBrowserRouter(
  [
    {
      element: <SiteLayout />,
      hydrateFallbackElement: <></>,
      children: [
        {
          index: true,
          lazy: async () => ({
            Component: (await import("./pages/Home")).HomePage,
          }),
        },
        {
          path: "como-usar",
          lazy: async () => ({
            Component: (await import("./pages/Guide")).GuidePage,
          }),
        },
        {
          path: "componentes",
          lazy: async () => ({
            Component: (await import("./pages/Components")).ComponentsPage,
          }),
        },
        {
          path: "componentes/:slug",
          loader: async ({ params }) => {
            const { loadComponent } = await import("./libs/examples");
            return loadComponent(params.slug);
          },
          lazy: async () => ({
            Component: (await import("./pages/Component")).ComponentPage,
          }),
        },
        {
          path: "tokens",
          lazy: async () => ({
            Component: (await import("./pages/Tokens")).TokensPage,
          }),
        },
        {
          path: "*",
          lazy: async () => ({
            Component: (await import("./pages/NotFound")).NotFoundPage,
          }),
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
