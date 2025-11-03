'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState('want to read')

  // Fetch books on load
  useEffect(() => {
    fetchBooks()
  }, [])

  async function fetchBooks() {
    const { data } = await supabase
      .from('books')
      .select('*')
      .order('created_at', { ascending: false })
    setBooks(data || [])
  }

  async function addBook(e) {
    e.preventDefault()
    if (!title || !author) return

    await supabase
      .from('books')
      .insert([{ title, author, status }])

    setTitle('')
    setAuthor('')
    fetchBooks()
  }

  async function deleteBook(id) {
    await supabase.from('books').delete().eq('id', id)
    fetchBooks()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Book Tracker</h1>

        {/* Add Book Form */}
        <form onSubmit={addBook} className="bg-white p-6 rounded-lg shadow mb-8">
          <input
            type="text"
            placeholder="Book title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          />
          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          >
            <option>want to read</option>
            <option>reading</option>
            <option>finished</option>
          </select>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Add Book
          </button>
        </form>

        {/* Book List */}
        <div className="space-y-3">
          {books.map((book) => (
            <div key={book.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{book.title}</h3>
                <p className="text-gray-600">{book.author}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                  {book.status}
                </span>
              </div>
              <button
                onClick={() => deleteBook(book.id)}
                className="text-red-600 hover:text-red-800"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}