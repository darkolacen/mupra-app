import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Layout({ children }) {
  return (
    <div className="page">
      <a className="skip-link" href="#vsebina">
        Preskoči na vsebino
      </a>
      <Header />
      <main id="vsebina">{children}</main>
      <Footer />
    </div>
  );
}
