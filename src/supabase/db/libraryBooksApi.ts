import { supabase } from '../../lib/supabaseClient'

export type LibraryBook = {
  id: string
  title: string
  author: string
  isbn?: string
  subject?: string
  total_copies?: number
  available_copies?: number
  location_shelf?: string
  created_at?: string
}

export type LibraryBookInsert = Omit<LibraryBook, 'id' | 'created_at'>

export const libraryBooksApi = {
  // Add book
  async addBook(book: LibraryBookInsert) {
    const { data, error } = await supabase
      .from('library_books')
      .insert([book])
      .select()
      .single()
    if (error) throw error
    return data
  },

  // Get all books
  async getAllBooks() {
    try {
      const { data, error } = await supabase
        .from('library_books')
        .select('id, title, author, isbn, subject, total_copies, available_copies, location_shelf, created_at')
        .order('title', { ascending: true })
      if (error) throw error
      return data || []
    } catch (err: any) {
      console.error('Error fetching all books:', err)
      throw err
    }
  },

  // Get available books
  async getAvailableBooks() {
    try {
      const { data, error } = await supabase
        .from('library_books')
        .select('id, title, author, isbn, subject, total_copies, available_copies, location_shelf, created_at')
        .gt('available_copies', 0)
        .order('title', { ascending: true })
      if (error) throw error
      return data || []
    } catch (err: any) {
      console.error('Error fetching available books:', err)
      throw err
    }
  },

  // Get book by ID
  async getBookById(bookId: string) {
    try {
      const { data, error } = await supabase
        .from('library_books')
        .select('id, title, author, isbn, subject, total_copies, available_copies, location_shelf, created_at')
        .eq('id', bookId)
        .single()
      if (error) throw error
      return data
    } catch (err: any) {
      console.error('Error fetching book:', err)
      throw err
    }
  },

  // Update book
  async updateBook(bookId: string, updates: Partial<LibraryBookInsert>) {
    const { data, error } = await supabase
      .from('library_books')
      .update(updates)
      .eq('id', bookId)
      .select()
      .single()
    if (error) throw error
    return data
  },

  // Decrease available copies when borrowed
  async decrementAvailableCopies(bookId: string) {
    const book = await this.getBookById(bookId)
    if (book.available_copies <= 0) throw new Error('No copies available')
    
    return this.updateBook(bookId, {
      available_copies: book.available_copies - 1
    })
  },

  // Increase available copies when returned
  async incrementAvailableCopies(bookId: string) {
    const book = await this.getBookById(bookId)
    return this.updateBook(bookId, {
      available_copies: book.available_copies + 1
    })
  },

  // Delete book
  async deleteBook(bookId: string) {
    const { error } = await supabase
      .from('library_books')
      .delete()
      .eq('id', bookId)
    if (error) throw error
  }
}

