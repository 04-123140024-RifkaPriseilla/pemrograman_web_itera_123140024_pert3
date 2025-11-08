import React, { useState } from 'react'
import { useBooks } from '../../context/BookContext'
import BookForm from '../BookForm/BookForm'

export default function BookList({ filter = null, search = '' }){
  const { books, removeBook } = useBooks()
  const [editing, setEditing] = useState(null)

  const filtered = books.filter(b => {
    if(filter && filter !== '' && b.status !== filter) return false
    if(search && !(b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()))) return false
    return true
  })

  return (
    <div>
      {editing && <div className="modal"><BookForm initial={editing} onClose={() => setEditing(null)} /></div>}
      {filtered.length === 0 ? <p className="muted">Tidak ada buku.</p> : (
        <ul className="book-grid">
          {filtered.map(b => (
            <li key={b.id} className="card book-item">
              <div>
                <h3>{b.title}</h3>
                <p className="meta">{b.author}</p>
                <p className="status">{b.status}</p>
              </div>
              <div className="book-actions">
                <button className="btn" onClick={() => setEditing(b)}>Edit</button>
                <button className="btn danger" onClick={() => { if(confirm('Hapus buku?')) removeBook(b.id) }}>Hapus</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
