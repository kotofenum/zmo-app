import React from "react";
import { Route, Routes } from "react-router";
import { AboutPage } from "../../pages/about";
import { CatalogPage } from "../../pages/catalog";
import { ContactsPage } from "../../pages/contacts";
import { HomePage } from "../../pages/home";
import { BaseLayout } from "../../shared/layouts/base-layout";
import { routes } from "./routes";

interface IRoute {
  page: React.ReactNode;
  layout?: React.FC;
}

const publicRoutes: Record<string, IRoute> = {
  // Core app
  [routes.home]: { page: <HomePage /> },

  [routes.about]: { page: <AboutPage /> },

  [routes.catalog]: { page: <CatalogPage /> },

  [routes.contacts]: { page: <ContactsPage /> },
};

export const AppRouter = React.memo(function AppRouter() {
  return (
    <Routes>
      {Object.entries(publicRoutes).map(([path, route]) => {
        const Layout = route.layout ?? BaseLayout;

        return (
          <Route
            key={path}
            path={path}
            element={<Layout>{route.page}</Layout>}
          />
        );
      })}
    </Routes>
  );
});
