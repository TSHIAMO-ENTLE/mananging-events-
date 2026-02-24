export default function EventCard({ event, onDelete }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
      <h3>{event.title}</h3>
      <p>{event.date} at {event.time}</p>
      <p>{event.location}</p>
      <p>{event.description}</p>
      <button onClick={() => onDelete(event.id)}>Delete</button>
    </div>
  );
}