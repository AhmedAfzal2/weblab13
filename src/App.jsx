import { useState, useEffect } from "react";
import GuestForm from "./components/GuestForm";
import GuestList from "./components/GuestList";
import "./index.css";

export default function App() {
  const [guests, setGuests] = useState([]);
  const [toggleCount, setToggleCount] = useState(0);

  // runs when guests list changes. happens delayed after updating with usestate
  useEffect(() => {
    console.log("Updated guests list:", guests);
  }, [guests]);

  console.log("App component rendered");

  function handleAddGuest(newGuest) {
    setGuests((prev) => [...prev, newGuest]);
  }

  function handleToggleRSVP(id) {
    // multiple state updates to demonstrate batching
    setGuests((prev) =>
      prev.map((guest) =>
        guest.id === id ? { ...guest, rsvp: !guest.rsvp } : guest
      )
    );
    setToggleCount((prev) => prev + 1);

    // hour 2, to show delayed state updates
    console.log("State immediately after setGuests:", guests);
  }

  function handleRemoveGuest(id) {
    setGuests((prev) => prev.filter((guest) => guest.id !== id));
  }

  function handleUpdateGuest(id, updatedData) {
    setGuests((prev) =>
      prev.map((guest) =>
        guest.id === id ? { ...guest, ...updatedData } : guest
      )
    );
  }

  // rsvp
  const totalGuests = guests.length;
  const confirmedGuests = guests.filter((g) => g.rsvp).length;
  const unconfirmedGuests = totalGuests - confirmedGuests;

  return (
    <div className="app-container">
      <h1>Event Planner</h1>
      <div className="summary">
        <h2>RSVP Summary</h2>
        <p>Total: {totalGuests}</p>
        <p>Confirmed: {confirmedGuests}</p>
        <p>Unconfirmed: {unconfirmedGuests}</p>
        <p>Toggle Count: {toggleCount}</p>
      </div>
      <GuestForm onAddGuest={handleAddGuest} />
      <GuestList
        guests={guests}
        onToggleRSVP={handleToggleRSVP}
        onRemove={handleRemoveGuest}
        onUpdate={handleUpdateGuest}
      />
    </div>
  );
}
