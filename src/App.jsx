// client/src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import React from 'react';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import PostDetailPage from './pages/PostDetailPage';
import ExperiencesPage from './pages/ExperiencesPage';
import ExperienceDetailPage from './pages/ExperienceDetailPage';
import CircuitsPage from './pages/CircuitsPage';
import CircuitDetailPage from './pages/CircuitDetailPage';
import BookingPage from './pages/BookingPage';
import CategoriesPage from './pages/CategoriesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import VerifyEmailPage from './pages/auth/VerifyEmailPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

/** Filet de sécurité pour éviter l'écran blanc en cas d'erreur de rendu. */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center px-4 text-center">
          <div>
            <h1 className="text-3xl font-bold mb-3">Oups, une erreur s'est produite.</h1>
            <p className="text-gray-dark mb-6">Essayez de recharger la page.</p>
            <button onClick={() => window.location.reload()} className="btn btn-primary">Recharger</button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: '14px',
              background: '#332A20',
              color: '#F7F4F0',
              fontSize: '14px',
              boxShadow: '0 16px 40px rgba(51,42,32,0.25)',
            },
            success: { iconTheme: { primary: '#7FB069', secondary: '#fff' } },
            error: { iconTheme: { primary: '#FF6B6B', secondary: '#fff' } },
          }}
        />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="experiences" element={<ExperiencesPage />} />
            <Route path="experiences/region/:slug" element={<ExperiencesPage />} />
            <Route path="experience/:slug" element={<ExperienceDetailPage />} />
            <Route path="circuits" element={<CircuitsPage />} />
            <Route path="circuit/:slug" element={<CircuitDetailPage />} />
            <Route path="reservation/:type/:slug" element={<BookingPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="post/:slug" element={<PostDetailPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="category/:slug" element={<BlogPage />} />
            <Route path="tag/:slug" element={<BlogPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="legal" element={<LegalPage doc="legal" />} />
            <Route path="privacy-policy" element={<LegalPage doc="privacy" />} />
            <Route path="terms" element={<LegalPage doc="terms" />} />
            <Route path="cookies" element={<LegalPage doc="cookies" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Auth - pages plein écran, sans header/footer global */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
