import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-stp-accent/30 bg-stp-navy-deep py-10 text-sm text-white/70">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
      <p>© {new Date().getFullYear()} SPCM Mirage. All rights reserved.</p>
      <div className="flex items-center gap-4">
        <Link className="hover:text-stp-accent" to="/">
          Back to top
        </Link>
        <span aria-hidden="true" className="text-stp-accent/40">
          •
        </span>
        <a
          className="hover:text-stp-accent"
          href="https://www.canva.com/"
          target="_blank"
          rel="noreferrer"
        >
          Canva inspiration
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
