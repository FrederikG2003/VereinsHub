import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import { HomePage } from "./pages/HomePage";
import { SessionsPage } from "./pages/SessionsPage";
import { EventsPage } from "./pages/EventsPage";
import { StatsPage } from "./pages/StatsPage";
import { MembersPage } from "./pages/MembersPage";
import { MemberDetailPage } from "./pages/MemberDetailPage";
import { MemberNewPage } from "./pages/MemberNewPage";
import { CoachesPage } from "./pages/CoachesPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ProfileEditPage } from "./pages/ProfileEditPage";
import { AdminPage } from "./pages/AdminPage";
import { ImpressumPage } from "./pages/ImpressumPage";
import { DatenschutzPage } from "./pages/DatenschutzPage";
import { AgbPage } from "./pages/AgbPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LoginPage } from "./LoginPage";
import { RegisterPage } from "./RegisterPage";
import { useState } from "react";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!localStorage.getItem('x-role'));
  const [authView, setAuthView] = useState<'login' | 'register'>('login');

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('x-role');
    localStorage.removeItem('x-user-id');
    localStorage.removeItem('x-user-name');
    localStorage.removeItem('x-user-email');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <>
        {authView === 'login' ? (
          <LoginPage
            onLogin={handleLogin}
            onSwitchToRegister={() => setAuthView('register')}
          />
        ) : (
          <RegisterPage
            onRegister={() => setAuthView('login')}
            onSwitchToLogin={() => setAuthView('login')}
          />
        )}
        <Toaster />
      </>
    );
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />

            {/* Rechtliche Seiten - für alle eingeloggten Nutzer */}
            <Route path="impressum" element={<ImpressumPage />} />
            <Route path="datenschutz" element={<DatenschutzPage />} />
            <Route path="agb" element={<AgbPage />} />

            {/* Alle eingeloggten Nutzer (Mitglieder, Trainer, Admin) */}
            <Route element={<ProtectedRoute allowedRoles={['mitglied', 'trainer', 'admin']} />}>
              <Route path="sessions" element={<SessionsPage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="statistik" element={<StatsPage />} />
              <Route path="mitglieder" element={<MembersPage />} />
              <Route path="mitglieder/:id" element={<MemberDetailPage />} />
              <Route path="trainer" element={<CoachesPage />} />
              <Route path="profil" element={<ProfilePage />} />
              <Route path="profil/bearbeiten" element={<ProfileEditPage />} />
            </Route>

            {/* Nur Admins */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="mitglieder/neu" element={<MemberNewPage />} />
              <Route path="admin" element={<AdminPage />} />
            </Route>

          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </>
  );
}

