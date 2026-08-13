import React from 'react'

export default function EventList({ events, onUpdate, onDelete }) {
  if (!events || events.length === 0) return <p>No events yet</p>
  return (
    <ul className="event-list">
      {events.map(e => (
        <li key={e.id} className="event-item">
          <div>
            <strong>{e.title}</strong>
            <div>{e.date} — {e.location}</div>
            <div>{e.description}</div>
          </div>
          <div className="controls">
            <button onClick={() => {
              const title = prompt('Title', e.title)
              if (title === null) return
              onUpdate(e.id, { title })
            }}>Edit</button>
            <button onClick={() => onDelete(e.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}
