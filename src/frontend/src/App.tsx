import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() =>
  import("@/pages/Home").then((m) => ({ default: m.HomePage })),
);
const ProfilesPage = lazy(() =>
  import("@/pages/Profiles").then((m) => ({ default: m.ProfilesPage })),
);
const ProfileDetailPage = lazy(() =>
  import("@/pages/ProfileDetail").then((m) => ({
    default: m.ProfileDetailPage,
  })),
);
const AboutPage = lazy(() =>
  import("@/pages/About").then((m) => ({ default: m.AboutPage })),
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 * 5 },
  },
});

function PageLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-full max-w-md" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-64 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

// Root route with Layout
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const profilesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profiles",
  component: ProfilesPage,
  validateSearch: (search: Record<string, unknown>) => ({
    gender: typeof search.gender === "string" ? search.gender : undefined,
    religion: typeof search.religion === "string" ? search.religion : undefined,
    location: typeof search.location === "string" ? search.location : undefined,
    community:
      typeof search.community === "string" ? search.community : undefined,
    minAge:
      typeof search.minAge === "string" ? Number(search.minAge) : undefined,
    maxAge:
      typeof search.maxAge === "string" ? Number(search.maxAge) : undefined,
    q: typeof search.q === "string" ? search.q : undefined,
  }),
});

const profileDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profiles/$profileId",
  component: ProfileDetailPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  profilesRoute,
  profileDetailRoute,
  aboutRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
