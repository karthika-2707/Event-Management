import React, { useEffect, useState } from 'react'
import axios from 'axios'
import EventForm from './EventForm'
import EventList from './EventList'

export default function App() {
  const [events, setEvents] = useState([])

  const fetchEvents = async () => {
    const res = await axios.get('/api/events')
    setEvents(res.data)
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const addEvent = async (payload) => {
    const res = await axios.post('/api/events', payload)
    setEvents(prev => [...prev, res.data])
  }

  const updateEvent = async (id, payload) => {
    const res = await axios.put(`/api/events/${id}`, payload)
    setEvents(prev => prev.map(e => e.id === id ? res.data : e))
  }

  const deleteEvent = async (id) => {
    await axios.delete(`/api/events/${id}`)
    setEvents(prev => prev.filter(e => e.id !== id))
  }

  return (
    <div className="container">
      <h1>Event Management</h1>
      <EventForm onSubmit={addEvent} />
      <EventList events={events} onUpdate={updateEvent} onDelete={deleteEvent} />
    </div>
  )
}
