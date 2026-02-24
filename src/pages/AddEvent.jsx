import { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";

export default function AddEvent() {
  const { addEvent } = useContext(EventContext);
  const [form, setForm] = useState({
    title: "", date: "", time: "", location: "", description: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addEvent({ ...form, id: Date.now() });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 60 }}>
      <h2>Add Event</h2>
      <input placeholder="Event name" onChange={e => setForm({...form, title:e.target.value})} />
      <input type="date" onChange={e => setForm({...form, date:e.target.value})} />
      <input type="time" onChange={e => setForm({...form, time:e.target.value})} />
      <input placeholder="Location" onChange={e => setForm({...form, location:e.target.value})} />
      <textarea placeholder="Description" onChange={e => setForm({...form, description:e.target.value})}></textarea>
      <button>Add</button>
    </form>
  );
}