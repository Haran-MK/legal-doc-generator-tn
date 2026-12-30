import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';

const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const RentalForm = lazy(() => import('./pages/RentalForm'));
const NDAForm = lazy(() => import('./pages/NDAForm'));
const Review = lazy(() => import('./pages/Review'));
const AIHelp = lazy(() => import('./pages/AIHelp'));
const Preview = lazy(() => import('./pages/Preview'));
const MyDocuments = lazy(() => import('./pages/MyDocuments'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-sm text-text-secondary">
      Loading page...
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/rental-form" element={<RentalForm />} />
              <Route path="/nda-form" element={<NDAForm />} />
              <Route path="/review" element={<Review />} />
              <Route path="/ai-help" element={<AIHelp />} />
              <Route path="/preview" element={<Preview />} />
              <Route path="/my-documents" element={<MyDocuments />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
