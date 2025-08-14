import { ROUTE_DATA } from "./utils/types";
import { DashboardPage, LazyComponent, LoginPage } from "./LazyComponents";

export const PUBLIC_ROUTES: ROUTE_DATA[] = [
  {
    path: `/login/*`,
    element: <LazyComponent component={LoginPage} />,
  },
];

export const PROTECTED_ROUTES: ROUTE_DATA[] = [
  {
    path: `/`,
    element: <LazyComponent component={DashboardPage} />,
  },
];
