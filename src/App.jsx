import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesIndexPage from './pages/ServicesIndexPage.jsx';
import ServiceDetailPage from './pages/ServiceDetailPage.jsx';
import IndustriesIndexPage from './pages/IndustriesIndexPage.jsx';
import IndustryDetailPage from './pages/IndustryDetailPage.jsx';
import ProcessPage from './pages/ProcessPage.jsx';
import WhyUsPage from './pages/WhyUsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { RouterProvider, useRouter } from './router/Router.jsx';
import { getIndustryBySlug, getServiceBySlug } from './data/content.js';

function PageView() {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/services') return <ServicesIndexPage />;
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    if (getServiceBySlug(slug)) return <ServiceDetailPage slug={slug} />;
    return <ServicesIndexPage />;
  }
  if (path === '/industries') return <IndustriesIndexPage />;
  if (path.startsWith('/industries/')) {
    const slug = path.replace('/industries/', '');
    if (getIndustryBySlug(slug)) return <IndustryDetailPage slug={slug} />;
    return <IndustriesIndexPage />;
  }
  if (path === '/process') return <ProcessPage />;
  if (path === '/why-us') return <WhyUsPage />;
  if (path === '/contact') return <ContactPage />;

  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <PageView />
      </main>
      <Footer />
      <WhatsAppButton />
    </RouterProvider>
  );
}
