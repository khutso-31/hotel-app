import { useState } from 'react'

const initial = [
  { no: 101, cat: 'Garden Double', status: 'Ready' },
  { no: 110, cat: 'Garden Twin', status: 'Repair' },
  { no: 112, cat: 'Deluxe Double', status: 'Cleaning' },
  { no: 204, cat: 'Sea View Suite', status: 'Ready' },
  { no: 215, cat: 'Sea View Suite', status: 'Occupied' },
  { no: 307, cat: 'Family Room', status: 'Cleaning' },
]

export default function RoomManagement() {
  const [rooms, setRooms] = useState(initial)
  const assign = (no) =>
    setRooms(rooms.map((r) => (r.no === no ? { ...r, status: 'Cleaning' } : r)))
  const markReady = (no) =>
    setRooms(rooms.map((r) => (r.no === no ? { ...r, status: 'Ready' } : r)))

  return (
    <div className="screen">
      <h1>Rooms</h1>
      <p>Housekeeping and availability</p>
      <div className="stats">
        <div className="stat">
          <b>14</b>Ready
        </div>
        <div className="stat">
          <b>6</b>Cleaning
        </div>
        <div className="stat">
          <b>2</b>Repair
        </div>
      </div>
      <table>
        <tbody>
          <tr>
            <th>Room</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
          {rooms.map((r) => (
            <tr key={r.no}>
              <td>{r.no}</td>
              <td>{r.cat}</td>
              <td>
                <span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span>
              </td>
              <td>
                <button onClick={() => assign(r.no)}>Assign Cleaner</button>{' '}
                <button onClick={() => markReady(r.no)}>Mark Ready</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
