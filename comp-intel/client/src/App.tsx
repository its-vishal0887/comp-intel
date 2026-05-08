import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/Home';
import { SalaryTablePage } from './pages/SalaryTablePage';
import { CompanyPage } from './pages/CompanyPage';
import { ComparePage } from './pages/ComparePage';
import { IngestModal } from './components/IngestModal';

function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <p className="text-8xl font-black text-white/5 mb-4">404</p>
        <h1 className="text-2xl font-bold text-white mb-2">Page Not Found</h1>
        <p className="text-[--text-secondary] mb-6">The page you're looking for doesn't exist.</p>
        <a href="/" className="btn-primary">Go Home</a>
      </div>
    </main>
  );
}

export default function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <BrowserRouter>
      {showModal && (
        <IngestModal onClose={() => setShowModal(false)} />
      )}
      <div className="flex flex-col min-h-screen">
        <Navbar onSubmitClick={() => setShowModal(true)} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/salaries" element={<SalaryTablePage />} />
          <Route path="/company/:slug" element={<CompanyPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <footer className="border-t border-white/5 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between text-xs text-[--text-muted]">
            <p>
              <span className="font-semibold text-[--text-secondary]">Comp</span>
              <span className="font-semibold text-accent">Intel</span>
              {' '}— Level-first compensation intelligence for India tech.
            </p>
            <p>Data is crowdsourced and for informational purposes only.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
