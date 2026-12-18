import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import Home from "./pages/Home";
import About from "./pages/About";
import Students from "./pages/Students";
import Training from "./pages/Training";
import Partners from "./pages/Partners";
import GetInvolved from "./pages/GetInvolved";
import Donate from "./pages/Donate";
import Apply from "./pages/Apply";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <ScrollManager />
      <div className="flex min-h-screen flex-col font-sans">
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/students" element={<Students />} />
            <Route path="/training" element={<Training />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
