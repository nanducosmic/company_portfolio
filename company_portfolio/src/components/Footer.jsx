import "../styles/legal.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Smart Advanced Solutions LLC. All rights
        reserved.
      </p>
    </footer>
  );
}
