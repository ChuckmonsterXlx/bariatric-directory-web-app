import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomePage from '@/pages/HomePage';
import DirectoryPage from '@/pages/DirectoryPage';
import ProfessionalDetailPage from '@/pages/ProfessionalDetailPage';
import RegisterPage from '@/pages/RegisterPage';
import AdminPage from '@/pages/AdminPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import ProfessionalProfilePage from '@/pages/ProfessionalProfilePage';
import SubscriptionPage from '@/pages/SubscriptionPage';
import ManageSubscriptionPage from '@/pages/ManageSubscriptionPage';
import CheckoutPage from '@/pages/CheckoutPage';
import PaymentStatusPage from '@/pages/PaymentStatusPage';
import AdvancedReportsPage from '@/pages/AdvancedReportsPage';
import SystemSettingsPage from '@/pages/SystemSettingsPage';
import { SubscriptionProvider } from '@/context/SubscriptionContext';
import BlogPage from '@/pages/BlogPage';
import BlogPostPage from '@/pages/BlogPostPage';
import AdminBlogPage from '@/pages/AdminBlogPage';
import AdminServicesCatalogPage from '@/pages/AdminServicesCatalogPage';
import AdminSponsorsPage from '@/pages/AdminSponsorsPage';
import SponsorDashboardPage from '@/pages/SponsorDashboardPage';
import AdminNoticesPage from '@/pages/AdminNoticesPage';
import CreateCompanyPage from '@/pages/CreateCompanyPage';
import CompanyProfilePage from '@/pages/CompanyProfilePage';
import ManageCompanyPage from '@/pages/ManageCompanyPage';
import LoginPage from '@/pages/LoginPage';
import { AuthProvider } from '@/contexts/SupabaseAuthContext';
import { CompanyProvider } from '@/contexts/CompanyContext';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/directorio" element={<DirectoryPage />} />
        <Route path="/profesional/:id" element={<ProfessionalDetailPage />} />
        <Route path="/empresa/:id" element={<CompanyProfilePage />} />
        <Route path="/mi-perfil" element={<ProfessionalProfilePage />} />
        <Route path="/mi-empresa/crear" element={<CreateCompanyPage />} />
        <Route path="/mi-empresa/gestionar" element={<ManageCompanyPage />} />
        <Route path="/registro" element={<RegisterPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/blog" element={<AdminBlogPage />} />
        <Route path="/admin/servicios" element={<AdminServicesCatalogPage />} />
        <Route path="/admin/sponsors" element={<AdminSponsorsPage />} />
        <Route path="/admin/avisos" element={<AdminNoticesPage />} />
        <Route path="/admin/reportes" element={<AdvancedReportsPage />} />
        <Route path="/admin/configuracion" element={<SystemSettingsPage />} />
        <Route path="/sponsor/dashboard" element={<SponsorDashboardPage />} />
        <Route path="/nosotros" element={<AboutPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/suscripcion" element={<SubscriptionPage />} />
        <Route path="/mi-suscripcion" element={<ManageSubscriptionPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment-status" element={<PaymentStatusPage />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <SubscriptionProvider>
          <CompanyProvider>
            <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
              <Helmet>
                <title>CMCOEM - Directorio Oficial de Cirugía Bariátrica en México</title>
                <meta name="description" content="Encuentra profesionales certificados en cirugía bariátrica y obesidad en México. Directorio oficial del Colegio Mexicano de Cirugía de Obesidad y Enfermedades Metabólicas." />
                <meta property="og:title" content="CMCOEM - Directorio Oficial de Cirugía Bariátrica" />
                <meta property="og:description" content="Conecta con cirujanos bariátricos, nutriólogos y psicólogos especializados certificados por CMCOEM en toda la República Mexicana." />
                <meta name="keywords" content="cirugía bariátrica, obesidad, CMCOEM, México, cirujanos certificados, nutriólogos, psicólogos" />
              </Helmet>
              
              <Navbar />
              
              <main className="flex-1">
                <AnimatedRoutes />
              </main>
              
              <Footer />
              <Toaster />
            </div>
          </CompanyProvider>
        </SubscriptionProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;