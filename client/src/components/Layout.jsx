import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

export default function Layout({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#vsebina">
        Preskoči na vsebino
      </a>
      <Header />
      <main id="vsebina">{children}</main>
      <Footer />
    </div>
  );
}
