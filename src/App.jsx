import { Navigate, Route, Routes } from "react-router-dom";
import "./styles/App.css";
import ProtectedRoute from "./shared/components/ProtectedRoute";
import { USER_ROLES } from "./shared/constants";
import { Layout } from "./layout/Layout";
import { FeatureFlags } from "./pages/feature-flags/FeatureFlags";
import { AuthPage } from "./pages/auth/AuthPage";

function App() {
  return (
    <Routes>
      {/* default → login */}
      <Route path="/" element={<Navigate to="/auth" replace />} />

      {/* public */}
      <Route path="/auth" element={<AuthPage />} />

      {/* protected SA routes */}
      <Route
        element={
          <ProtectedRoute allowedRole={USER_ROLES.OA}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/feature-flags" element={<FeatureFlags />} />
        {/* add future SA routes here */}
      </Route>

      {/* fallback */}
      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  );
}

export default App;
