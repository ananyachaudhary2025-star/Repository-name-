export default function TicketConfirmation() {
  const ticketId = "MS-10293"; // placeholder (backend will replace)

  return (
    <div className="confirmation-wrapper">
      {/* Background Brand */}
      <h1 className="brand-bg">MediSync</h1>

      {/* Confirmation Card */}
      <div className="glass-card confirmation-card">
        <h2>Ticket Raised Successfully</h2>
        <p className="subtext">
          Our team will contact you shortly.
        </p>

        <p className="ticket-id">
          Ticket ID: <span>#{ticketId}</span>
        </p>
      </div>
    </div>
  );
}
