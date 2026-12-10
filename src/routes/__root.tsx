import React, { Suspense, lazy } from "react";
import {
  Outlet,
  Link,
  createRootRoute,
  useRouterState,
} from "@tanstack/react-router";
import { ThemeProvider } from "@/lib/theme";
import { HelmetProvider } from "react-helmet-async";

import appCss from "../styles.css?url";

const QueryProvider = lazy(() =>
  import("@/lib/query-provider").then((m) => ({ default: m.QueryProvider })),
);
const AuthProvider = lazy(() =>
  import("@/lib/auth-provider").then((m) => ({ default: m.AuthProvider })),
);
const StoreProvider = lazy(() =>
  import("@/lib/store").then((m) => ({ default: m.StoreProvider })),
);
const CouponProvider = lazy(() =>
  import("@/lib/coupon-provider").then((m) => ({ default: m.CouponProvider })),
);
const TopNav = lazy(() =>
  import("@/components/top-nav").then((m) => ({ default: m.TopNav })),
);
const AnnouncementBar = lazy(() =>
  import("@/components/AnnouncementBar").then((m) => ({
    default: m.AnnouncementBar,
  })),
);
const CouponPopup = lazy(() =>
  import("@/components/CouponPopup").then((m) => ({ default: m.CouponPopup })),
);

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isLegalPage = pathname === "/privacy-policy" || pathname === "/delete-account";

  return (
    <HelmetProvider>
      <ThemeProvider>
        {isLegalPage ? (
          <div className="min-h-screen bg-background">
            <Outlet />
          </div>
        ) : (
          <Suspense fallback={<div className="min-h-screen" />}>
            <QueryProvider>
              <AuthProvider>
                <StoreProvider>
                  <CouponProvider>
                    <div className="min-h-screen bg-background">
                      <AnnouncementBar />
                      <TopNav />
                      <Outlet />
                      <CouponPopup />
                    </div>
                  </CouponProvider>
                </StoreProvider>
              </AuthProvider>
            </QueryProvider>
          </Suspense>
        )}
      </ThemeProvider>
    </HelmetProvider>
  );
}

