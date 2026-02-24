import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={{ position: "fixed", top: 0, width: "100%", background: "#222", color: "#fff", padding: "10px" }}>
      <nav>
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/add">Add Event</Link> |{" "}
        <Link to="/help">Help</Link>
      </nav>
    </header>
  );
}