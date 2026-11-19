import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ScrollManager } from './components/layout/ScrollManager';
import { Link } from './components/ui';
import { DivisionProvider } from './context/DivisionContext';
import { FranchiseGrowthPage } from './pages/FranchiseGrowthPage';
import { HomePage } from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';
import { InsightArticlePage } from './pages/InsightArticlePage';
import { InsightsPage } from './pages/InsightsPage';
import { MaPage } from './pages/MaPage';
import { TeamPage } from './pages/TeamPage';
import { ManufacturingPage } from './pages/ManufacturingPage';

function Layout() {
  return (
    <>
      <ScrollManager />
      <Link
        href="#main"
        className="fixed -top-15 left-4 z-[200] rounded-sm bg-navy-900 px-4.5 py-3 font-semibold text-white transition-[top] duration-200 focus:top-3"
      >
        Skip to content
      </Link>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <DivisionProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="franchise-growth" element={<FranchiseGrowthPage />} />
            <Route path="manufacturing" element={<ManufacturingPage />} />
            <Route path="ma-activity" element={<MaPage />} />
            <Route path="backed-by-experience" element={<TeamPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="insights/:slug" element={<InsightArticlePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </DivisionProvider>
    </BrowserRouter>
  );
}
