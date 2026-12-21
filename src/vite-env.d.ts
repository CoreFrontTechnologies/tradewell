/// <reference types="vite/client" />

declare module 'react-router-dom' {
  import type * as RR from 'react-router';
  export const BrowserRouter: typeof RR.BrowserRouter;
  export const Routes: typeof RR.Routes;
  export const Route: typeof RR.Route;
  export const Navigate: typeof RR.Navigate;
  export const Link: typeof RR.Link;
  export const NavLink: typeof RR.NavLink;
  export const Outlet: typeof RR.Outlet;
  export const useLocation: typeof RR.useLocation;
  export const useParams: typeof RR.useParams;
}
