import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Batches from "./pages/Batches";
import Apply from "./pages/Apply";
import Alumni from "./pages/Alumni";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import { PageTransitionWrapper } from './components/PageTransitions';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-content">
        <Navbar />
        <main id="main-content" style={{ minHeight: 'calc(100vh - 52px)' }}>
          <PageTransitionWrapper>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/batches" element={<Batches />} />
              <Route path="/apply" element={<Apply />} />
              <Route path="/alumni" element={<Alumni />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </PageTransitionWrapper>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;