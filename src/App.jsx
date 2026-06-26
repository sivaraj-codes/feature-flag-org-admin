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
      <Route path="/" element={<Navigate to="/auth" replace />} />

      <Route path="/auth" element={<AuthPage />} />

      <Route
        element={
          <ProtectedRoute allowedRole={USER_ROLES.OA}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/feature-flags" element={<FeatureFlags />} />
      </Route>

      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  );
}

export default App;
