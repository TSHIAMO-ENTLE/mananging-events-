import { useContext } from "react";
import { EventContext } from "../context/EventContext";
import EventCard from "../components/EventCard";

export default function Dashboard() {
  const { events, deleteEvent } = useContext(EventContext);

  return (
    <div style={{ marginTop: 60 }}>
      <h2>Upcoming Events</h2>
      {events.map(event => (
        <EventCard key={event.id} event={event} onDelete={deleteEvent} />
      ))}
    </div>
  );
}