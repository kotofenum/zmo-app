export enum Route {
  // Core app
  Home = "home",
  About = "about",
  Catalog = "catalog",
  Contacts = "contacts",
}

export const routes = {
  // Core app

  [Route.Home]: "/",

  [Route.About]: "/about",

  [Route.Catalog]: "/catalog",

  [Route.Contacts]: "/contacts",
} as const;
