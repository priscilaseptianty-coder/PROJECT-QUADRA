import { Routes, Route } from "react-router-dom";
import { AtelierProvider, useAtelier } from "./context/AtelierContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import PropertiesPage from "./pages/PropertiesPage.jsx";
import PropertyDetailPage from "./pages/PropertyDetailPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import MaterialsPage from "./pages/MaterialsPage.jsx";
import MaterialDetailPage from "./pages/MaterialDetailPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import { ArticlesPage, ArticleDetailPage } from "./pages/ArticlesPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";

function AppShell() {
  const { toast } = useAtelier();

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F0E7] text-[#2B2623]">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/:id" element={<PropertyDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/materials" element={<MaterialsPage />} />
          <Route path="/materials/:id" element={<MaterialDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs font-semibold shadow-lg border border-[#D6C7B0]/30"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AtelierProvider>
      <AppShell />
    </AtelierProvider>
  );
}
