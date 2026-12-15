import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { FirebaseErrorBoundary } from '@/src/components/FirebaseErrorBoundary';
import { CORPORATE_EASE } from '@/src/components/MotionPrimitives';
import { AuthProvider } from '@/src/hooks/useAuth';
import { LanguageProvider } from '@/src/hooks/useLanguage';
import { NavigationProvider, useNavigation } from '@/src/hooks/useNavigation';
import { SiteConfigProvider } from '@/src/hooks/useSiteConfig';
import { AdminLayout } from '@/src/layouts/AdminLayout';
import { PublicLayout } from '@/src/layouts/PublicLayout';
import { AboutPage } from '@/src/pages/AboutPage';
import { AccountPage } from '@/src/pages/AccountPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { HomePage } from '@/src/pages/HomePage';
import { InnovationPage } from '@/src/pages/InnovationPage';
import { LearningPage } from '@/src/pages/LearningPage';
import { ProductsPage } from '@/src/pages/ProductsPage';
import { RequestPage } from '@/src/pages/RequestPage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { AdminDashboardPage } from '@/src/pages/admin/AdminDashboardPage';

function AppRouter() {
  const { appMode, currentPage } = useNavigation();

  if (appMode === 'admin') {
    return (
      <AdminLayout>
        <AdminDashboardPage />
      </AdminLayout>
    );
  }

  const renderPublicPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'products':
        return <ProductsPage />;
      case 'innovation':
        return <InnovationPage />;
      case 'learning':
        return <LearningPage />;
      case 'contact':
        return <ContactPage />;
      case 'request':
        return <RequestPage />;
      case 'account':
        return <AccountPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <PublicLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: CORPORATE_EASE }}
        >
          {renderPublicPage()}
        </motion.div>
      </AnimatePresence>
    </PublicLayout>
  );
}

export default function App() {
  return (
    <FirebaseErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <AuthProvider>
            <SiteConfigProvider>
              <NavigationProvider>
                <AppRouter />
              </NavigationProvider>
            </SiteConfigProvider>
          </AuthProvider>
        </LanguageProvider>
      </MotionConfig>
    </FirebaseErrorBoundary>
  );
}
