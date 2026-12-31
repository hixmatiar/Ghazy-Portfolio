import { lazy, Suspense, useLayoutEffect } from "react";
import { createBrowserRouter, Navigate, Outlet, useLocation } from "react-router";
import { PageLoading } from "@/components/atoms/PageLoading";
import { ScrollToTop } from "@/components/atoms/ScrollToTop";
import { profileRepository } from "@/core/repositories";

const HomePage = lazy(() => import("@/pages/HomePage"));
const SkillPage = lazy(() => import("@/pages/SkillPage"));
const ProjectPage = lazy(() => import("@/pages/ProjectPage"));

function RootLayout() {
  const { pathname } = useLocation();
  const profile = profileRepository.get();

  // Scroll before route animations mount. Resetting in useEffect lets GSAP
  // ScrollTriggers initialize while the previous page's scrollY is still set;
  // `once: true` triggers can then kill themselves mid-refresh and corrupt the
  // trigger list.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <ScrollToTop label={profile.labels.scrollTop} />
      <Suspense fallback={<PageLoading label={profile.labels.loading} />}>
        <Outlet />
      </Suspense>
    </>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "skill/:slug", element: <SkillPage /> },
      { path: "project/:slug", element: <ProjectPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
