import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import MorePage from "./pages/MorePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import EmploymentPage from "./pages/EmploymentPage.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/employment" element={<EmploymentPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/more-page/:page" element={<MorePage />} />
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </Layout>
  );
}
