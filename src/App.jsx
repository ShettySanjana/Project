import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/Layout/Layout';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
// Lazy load pages (React.lazy + code splitting)
const Browse = lazy(() => import('./pages/Browse/Browse'));
const Watch = lazy(() => import('./pages/Watch/Watch'));
const Login = lazy(() => import('./pages/Login/Login'));
const ProfileSelect = lazy(() => import('./pages/ProfileSelect/ProfileSelect'));
const Search = lazy(() => import('./pages/Search/Search'));
const Details = lazy(() => import('./pages/Details/Details'));

function PageFallback() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 border-4 border-netflix-gray border-t-netflix-red rounded-full animate-spin" />
    </div>
  );
}

function RedirectToTitle({ mediaType }) {
  const { id } = useParams();
  return <Navigate to={`/title/${mediaType}/${id}`} replace />;
}

function ProtectedRoute({ children }) {
  const { user, token } = useSelector((state) => state.auth);
  if (!user || !token) return <Navigate to="/login" replace />;
  return children;
}

function ProfileRoute({ children }) {
  const { user, token } = useSelector((state) => state.auth);
  const currentProfile = useSelector((state) => state.profile);
  if (!user || !token) return <Navigate to="/login" replace />;
  if (!currentProfile) return <Navigate to="/profile" replace />;
  return children;
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<Suspense fallback={<PageFallback />}><Login /></Suspense>} />
        <Route path="/profile" element={<ProtectedRoute><Suspense fallback={<PageFallback />}><ProfileSelect /></Suspense></ProtectedRoute>} />
        <Route path="/" element={<ProfileRoute><Layout /></ProfileRoute>}>
          <Route index element={<Navigate to="/browse" replace />} />
          <Route path="browse" element={<Suspense fallback={<PageFallback />}><Browse /></Suspense>} />
          <Route path="watch/:mediaType/:id" element={<Suspense fallback={<PageFallback />}><Watch /></Suspense>} />
          <Route path="search" element={<Suspense fallback={<PageFallback />}><Search /></Suspense>} />
          <Route path="title/:mediaType/:id" element={<Suspense fallback={<PageFallback />}><Details /></Suspense>} />
          <Route path="movie/:id" element={<RedirectToTitle mediaType="movie" />} />
          <Route path="tv/:id" element={<RedirectToTitle mediaType="tv" />} />
        </Route>
        <Route path="*" element={<Navigate to="/browse" replace />} />
      </Routes>
    </ErrorBoundary>
  );
}
