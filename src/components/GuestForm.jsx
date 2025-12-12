import { useState } from "react";

export default function GuestForm({ onAddGuest }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newGuest = {
      id: Date.now(),
      name,
      email,
      rsvp: false,
    };

    onAddGuest?.(newGuest);
    setName("");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Add Guest</button>
    </form>
  );
}
