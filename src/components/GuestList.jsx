import { useState } from "react";

function GuestItem({ guest, onToggleRSVP, onRemove, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(guest.name);
  const [editedEmail, setEditedEmail] = useState(guest.email);

  const handleSave = () => {
    onUpdate(guest.id, { name: editedName, email: editedEmail });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(guest.name);
    setEditedEmail(guest.email);
    setIsEditing(false);
  };

  return (
    <li className={`guest-item ${guest.rsvp ? "rsvp-confirmed" : ""}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            placeholder="Name"
          />
          <input
            value={editedEmail}
            onChange={(e) => setEditedEmail(e.target.value)}
            placeholder="Email"
          />
          <div className="actions">
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <div className="guest-info">
            <strong>{guest.name}</strong> — {guest.email}
          </div>
          <div className="actions">
            <button onClick={() => setIsEditing(true)} aria-label="Edit">
              ✏️
            </button>
            <button onClick={() => onRemove(guest.id)} aria-label="Remove">
              🗑️
            </button>
            <button
              className={`confirm-btn ${
                guest.rsvp ? "confirmed" : "unconfirmed"
              }`}
              onClick={() => onToggleRSVP(guest.id)}
            >
              {guest.rsvp ? "Unconfirm" : "Confirm"}
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default function GuestList({
  guests,
  onToggleRSVP,
  onRemove,
  onUpdate,
}) {
  if (guests.length === 0) {
    return <p className="no-guests">No guests found.</p>;
  }

  return (
    <div className="guest-list">
      <ul>
        {guests.map((guest) => (
          <GuestItem
            key={guest.id}
            guest={guest}
            onToggleRSVP={onToggleRSVP}
            onRemove={onRemove}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
    </div>
  );
}
