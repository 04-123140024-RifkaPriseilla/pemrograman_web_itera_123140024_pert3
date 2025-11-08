import React, { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const BookContext = createContext()

export function BookProvider({ children }){
  const [books, setBooks] = useLocalStorage('my-books', [
    { id:'b-1', title:'Clean Code', author:'Robert C. Martin', status:'milik' }
  ])

  const addBook = (book) => setBooks(prev => [book, ...prev])
  const updateBook = (id, data) => setBooks(prev => prev.map(b => b.id === id ? {...b, ...data} : b))
  const removeBook = (id) => setBooks(prev => prev.filter(b => b.id !== id))

  return <BookContext.Provider value={{ books, addBook, updateBook, removeBook }}>{children}</BookContext.Provider>
}

export function useBooks(){ return useContext(BookContext) }
