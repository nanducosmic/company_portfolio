import "../styles/legal.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Contents</h3>

      <nav>
        {/* Terms of Service */}
        <a href="#tos">Terms of Service</a>
        <a href="#service" className="sub-item">Service Description</a>
        <a href="#usage" className="sub-item">Acceptable Use</a>
        <a href="#domain" className="sub-item">Domain & Warm-Up</a>
        <a href="#liability" className="sub-item">Liability</a>
        <a href="#modifications" className="sub-item">Modifications</a>

        <div className="divider-small" />

        {/* Privacy Policy */}
        <a href="#privacy">Privacy Policy</a>
        <a href="#data" className="sub-item">Data Protection</a>
        <a href="#rights" className="sub-item">Client Rights</a>
        <a href="#cookies" className="sub-item">Cookies & Tracking</a>
        <a href="#policy-updates" className="sub-item">Policy Updates</a>
      </nav>
    </aside>
  );
}
