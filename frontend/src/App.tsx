import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AppProvider } from "./context/AppContext";
import CinematicIntro from "./components/CinematicIntro";
import { Navbar, BottomNav } from "./components/Navbar";
import Footer from "./components/Footer";
import NaijaAI from "./components/NaijaAI";
import AmbientLayer from "./components/AmbientLayer";
import DemoMode from "./components/DemoMode";

import Home from "./pages/Home";
import TalentZone from "./pages/TalentZone";
import CategoryPage from "./pages/CategoryPage";
import Votes from "./pages/Votes";
import QuizArena from "./pages/QuizArena";
import NaijaLive from "./pages/NaijaLive";
import GlobalIcons from "./pages/GlobalIcons";
import FutureNigeria from "./pages/FutureNigeria";
import HallOfFame from "./pages/HallOfFame";
import MyArena from "./pages/MyArena";
import Auth from "./pages/Auth";
import StatePage from "./pages/StatePage";
import ImpactDashboard from "./pages/ImpactDashboard";
import OpportunityHub from "./pages/OpportunityHub";
import StateVsState from "./pages/StateVsState";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function AnimatedRoutes() {
  const loc = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={loc.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={loc}>
          <Route path="/" element={<Home />} />
          <Route path="/talent" element={<TalentZone />} />
          <Route path="/talent/:slug" element={<CategoryPage />} />
          <Route path="/votes" element={<Votes />} />
          <Route path="/quiz" element={<QuizArena />} />
          <Route path="/live" element={<NaijaLive />} />
          <Route path="/icons" element={<GlobalIcons />} />
          <Route path="/future" element={<FutureNigeria />} />
          <Route path="/hall" element={<HallOfFame />} />
          <Route path="/arena" element={<MyArena />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/state/:id" element={<StatePage />} />
          <Route path="/impact" element={<ImpactDashboard />} />
          <Route path="/opportunities" element={<OpportunityHub />} />
          <Route path="/state-vs" element={<StateVsState />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function DemoLauncher({ onStart }: { onStart: () => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 4000);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onStart}
      className="fixed bottom-20 left-4 z-[90] flex items-center gap-2 rounded-full bg-naija-gold/90 px-4 py-2.5 text-xs font-bold text-naija-ink shadow-lg shadow-naija-gold/30 backdrop-blur transition hover:scale-105 lg:bottom-6 lg:left-6"
    >
      🎬 <span>Demo Mode</span>
      <span className="hidden sm:inline">· 90s guided tour for judges</span>
    </motion.button>
  );
}

export default function App() {
  const [introDone, setIntroDone] = useState(true);
  const [demoActive, setDemoActive] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("nc-intro")) setIntroDone(true);
  }, []);

  const finishIntro = () => {
    sessionStorage.setItem("nc-intro", "1");
    setIntroDone(true);
  };

  return (
    <AppProvider>
      <BrowserRouter>
        <AnimatePresence>
          {!introDone && <CinematicIntro onDone={finishIntro} />}
        </AnimatePresence>

        {introDone && (
          <>
            <AmbientLayer />
            <ScrollTop />
            <Navbar />
            <main className="relative z-10 min-h-screen w-full overflow-x-hidden pt-24">
              <div className="w-full overflow-x-hidden">
                <AnimatedRoutes />
                <Footer />
              </div>
            </main>
            <BottomNav />
            <NaijaAI />
            <DemoLauncher onStart={() => setDemoActive(true)} />
            <AnimatePresence>
              {demoActive && <DemoMode onDone={() => setDemoActive(false)} />}
            </AnimatePresence>
          </>
        )}
      </BrowserRouter>
    </AppProvider>
  );
}
