import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import MorePage from "./pages/MorePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import EmploymentPage from "./pages/EmploymentPage.jsx";

export default function App() {
  const location = useLocation();

  return (
    <Layout>
      <div className="page-transition" key={location.pathname}>
        <Routes location={location}>
          <Route path="/employment" element={<EmploymentPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/more-page/:page" element={<MorePage />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>
    </Layout>
  );
}
