import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { FilterProvider } from "@/context/FilterContext";
import { DashboardPage } from "@/pages/DashboardPage";
import { DataStoryPage } from "@/pages/DataStoryPage";
import { VisualizationsPage } from "@/pages/VisualizationsPage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

// Root layout
const rootRoute = createRootRoute({
  component: () => (
    <FilterProvider>
      <div className="min-h-screen flex flex-col medical-grid-bg">
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </FilterProvider>
  ),
});

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: DashboardPage,
});

const visualizationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/visualizations",
  component: VisualizationsPage,
});

const storyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/story",
  component: DataStoryPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  visualizationsRoute,
  storyRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
