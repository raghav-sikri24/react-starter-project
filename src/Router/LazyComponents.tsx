import { lazy } from "react";
import { Suspense } from "react";
import Loading from "../components/Loading/view";

// Lazy load components
export const LoginPage = lazy(() => import("../pages/Login/view"));
export const DashboardPage = lazy(() => import("../pages/Dashboard/view"));

// Wrapper component for lazy-loaded routes
export const LazyComponent = ({
  component: Component,
}: {
  component: React.ComponentType;
}) => {
  return (
    <Suspense fallback={<Loading />}>
      <Component />
    </Suspense>
  );
};
