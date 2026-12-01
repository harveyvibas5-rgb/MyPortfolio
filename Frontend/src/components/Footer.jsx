import { ArrowUp } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>
          © {new Date().getFullYear()} — Designed & built with passion.
        </span>
        <a href="#home">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
