import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import { useAuth } from "@/api";
import { AdminLayout, Layout, ProtectedRoute } from "@/components/layout";
import { ROUTE_PATHS } from "@/constants";
import Admin from "@/pages/Admin";
import AdminColours from "@/pages/AdminColours";
import AdminDesigns from "@/pages/AdminDesigns";
import AdminPatterns from "@/pages/AdminPatterns";
import AdminSettings from "@/pages/AdminSettings";
import AdminUsers from "@/pages/AdminUsers";
import Auth from "@/pages/Auth";
import ColourLibrary from "@/pages/ColourLibrary";
import ColourPreview from "@/pages/ColourPreview";
import Dashboard from "@/pages/Dashboard";
import HowToUse from "@/pages/HowToUse";
import Landing from "@/pages/Landing";
import Upload from "@/pages/Upload";
import WallSelection from "@/pages/WallSelection";

const App = () => {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout variant="public" />}>
          <Route path={ROUTE_PATHS.auth} element={<Auth />} />
        </Route>
        <Route element={<Layout variant={user ? "app" : "public"} />}>
          <Route index element={<Landing />} />
          <Route path={ROUTE_PATHS.howToUse} element={<HowToUse />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout variant="app" />}>
            <Route path={ROUTE_PATHS.dashboard} element={<Dashboard />} />
            <Route path={ROUTE_PATHS.upload} element={<Upload />} />
            <Route
              path={ROUTE_PATHS.wallSelection}
              element={<WallSelection />}
            />
            <Route
              path={ROUTE_PATHS.colourPreview}
              element={<ColourPreview />}
            />
            <Route
              path={ROUTE_PATHS.colourLibrary}
              element={<ColourLibrary />}
            />
          </Route>
        </Route>
        <Route element={<ProtectedRoute adminOnly />}>
          <Route element={<AdminLayout />}>
            <Route path={ROUTE_PATHS.admin} element={<Admin />} />
            <Route path={ROUTE_PATHS.adminColours} element={<AdminColours />} />
            <Route
              path={ROUTE_PATHS.adminPatterns}
              element={<AdminPatterns />}
            />
            <Route path={ROUTE_PATHS.adminUsers} element={<AdminUsers />} />
            <Route path={ROUTE_PATHS.adminDesigns} element={<AdminDesigns />} />
            <Route
              path={ROUTE_PATHS.adminSettings}
              element={<AdminSettings />}
            />
          </Route>
        </Route>
        <Route
          path="*"
          element={<Navigate to={ROUTE_PATHS.landing} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
