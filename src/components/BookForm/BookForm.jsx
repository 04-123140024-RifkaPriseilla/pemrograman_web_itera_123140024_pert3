import React, { useState, useEffect } from 'react'
import { useBooks } from '../../context/BookContext'

function validate(book){
  const errors = {}
  if(!book.title || book.title.trim().length < 2) errors.title = 'Judul minimal 2 karakter'
  if(!book.author || book.author.trim().length < 2) errors.author = 'Penulis minimal 2 karakter'
  if(!['milik','baca','beli'].includes(book.status)) errors.status = 'Status tidak valid'
  return errors
}

export default function BookForm({ initial = null, onClose }){
  const { addBook, updateBook } = useBooks()
  const [book, setBook] = useState(initial || { title:'', author:'', status:'milik' })
  const [errors, setErrors] = useState({})

  useEffect(()=> setErrors({}), [book])

  const submit = (e) => {
    e.preventDefault()
    const v = validate(book)
    if(Object.keys(v).length) return setErrors(v)

    if(initial && initial.id) updateBook(initial.id, book)
    else addBook({ ...book, id: 'b-' + Date.now() })
    if(onClose) onClose()
  }

  return (
    <form className="card form" onSubmit={submit}>
      <label>Judul
        <input value={book.title} onChange={e => setBook({...book, title: e.target.value})} />
        {errors.title && <small className="error">{errors.title}</small>}
      </label>

      <label>Penulis
        <input value={book.author} onChange={e => setBook({...book, author: e.target.value})} />
        {errors.author && <small className="error">{errors.author}</small>}
      </label>

      <label>Status
        <select value={book.status} onChange={e => setBook({...book, status: e.target.value})}>
          <option value="milik">Milik</option>
          <option value="baca">Sedang dibaca</option>
          <option value="beli">Ingin dibeli</option>
        </select>
        {errors.status && <small className="error">{errors.status}</small>}
      </label>

      <div className="form-actions">
        <button className="btn primary" type="submit">Simpan</button>
        {onClose && <button type="button" className="btn" onClick={onClose}>Batal</button>}
      </div>
    </form>
  )
}
