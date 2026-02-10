import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TicketChat() {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  return (
    <div className="center">
      <div className="glass-card" style={{ width: "600px" }}>
        <h2>Describe your issue</h2>

        <textarea
          rows="5"
          placeholder="Type your issue or request here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          className="btn"
          disabled={!text}
          onClick={() => navigate("/ticket-confirmation")}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
