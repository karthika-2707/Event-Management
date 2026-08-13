import React, { useState } from 'react'

export default function EventForm({ onSubmit, initial = {} }) {
  const [title, setTitle] = useState(initial.title || '')
  const [date, setDate] = useState(initial.date || '')
  const [location, setLocation] = useState(initial.location || '')
  const [description, setDescription] = useState(initial.description || '')

  const submit = (e) => {
    e.preventDefault()
    if (!title) return
    onSubmit({ title, date, location, description })
    setTitle('')
    setDate('')
    setLocation('')
    setDescription('')
  }

  return (
    <form onSubmit={submit} className="event-form">
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button type="submit">Add Event</button>
    </form>
  )
}
