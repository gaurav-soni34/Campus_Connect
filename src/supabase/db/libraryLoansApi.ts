import { supabase } from '../../lib/supabaseClient'

export type LibraryLoan = {
  id: string
  student_id: string
  book_id: string
  issued_at: string
  due_date: string
  returned_at?: string | null
  fine: number
  created_at: string
  updated_at: string
}

/**
 * Library Loans API
 * Manages active and completed loans
 * Loans are created when admin approves a request
 * Loans are marked as returned when book is returned
 * Fine is calculated based on late return: 25 rupees per day
 */
const FINE_PER_DAY = 25 // rupees per day

export const libraryLoansApi = {
  // Get all active loans for a student (where returned_at IS NULL)
  async getStudentActiveLoans(studentId: string) {
    try {
      const { data, error } = await supabase
        .from('library_loans')
        .select('*, book:book_id(id, title, author)')
        .eq('student_id', studentId)
        .is('returned_at', null)
        .order('due_date', { ascending: true })
      
      if (error) throw error
      
      return data as (LibraryLoan & { book?: any })[]
    } catch (err: any) {
      console.error('Error fetching active loans:', err)
      throw err
    }
  },

  // Get all loans (active and completed) for a student
  async getStudentLoanHistory(studentId: string) {
    try {
      const { data, error } = await supabase
        .from('library_loans')
        .select('*, book:book_id(id, title, author)')
        .eq('student_id', studentId)
        .order('issued_at', { ascending: false })
      
      if (error) throw error
      
      return data as (LibraryLoan & { book?: any })[]
    } catch (err: any) {
      console.error('Error fetching loan history:', err)
      throw err
    }
  },

  // Get all active loans across all students (admin view)
  async getAllActiveLoans() {
    try {
      const { data, error } = await supabase
        .from('library_loans')
        .select('*, profile:student_id(full_name, email), book:book_id(title, author)')
        .is('returned_at', null)
        .order('due_date', { ascending: true })
      
      if (error) throw error
      
      return data as (LibraryLoan & { profile?: any; book?: any })[]
    } catch (err: any) {
      console.error('Error fetching all active loans:', err)
      throw err
    }
  },

  // Get overdue loans (where due_date < today AND returned_at IS NULL)
  async getOverdueLoans() {
    try {
      const today = new Date().toISOString().split('T')[0]
      
      const { data, error } = await supabase
        .from('library_loans')
        .select('*, profile:student_id(full_name, email), book:book_id(title, author)')
        .lt('due_date', today)
        .is('returned_at', null)
        .order('due_date', { ascending: true })
      
      if (error) throw error
      
      return data as (LibraryLoan & { profile?: any; book?: any })[]
    } catch (err: any) {
      console.error('Error fetching overdue loans:', err)
      throw err
    }
  },

  // Get all unpaid fines (where fine > 0)
  async getUnpaidFines() {
    try {
      const { data, error } = await supabase
        .from('library_loans')
        .select('*, profile:student_id(full_name, email), book:book_id(title, author)')
        .gt('fine', 0)
        .order('updated_at', { ascending: true })
      
      if (error) throw error
      
      return data as (LibraryLoan & { profile?: any; book?: any })[]
    } catch (err: any) {
      console.error('Error fetching unpaid fines:', err)
      throw err
    }
  },

  // Get unpaid fines for a specific student
  async getStudentUnpaidFines(studentId: string) {
    try {
      const { data, error } = await supabase
        .from('library_loans')
        .select('*, book:book_id(id, title, author)')
        .eq('student_id', studentId)
        .gt('fine', 0)
        .order('updated_at', { ascending: true })
      
      if (error) throw error
      
      return data as (LibraryLoan & { book?: any })[]
    } catch (err: any) {
      console.error('Error fetching student unpaid fines:', err)
      throw err
    }
  },

  // Get a specific loan by ID
  async getLoan(loanId: string) {
    try {
      const { data, error } = await supabase
        .from('library_loans')
        .select('*, profile:student_id(full_name, email), book:book_id(id, title, author)')
        .eq('id', loanId)
        .single()
      
      if (error) throw error
      
      return data as (LibraryLoan & { profile?: any; book?: any })
    } catch (err: any) {
      console.error('Error fetching loan:', err)
      throw err
    }
  },

  // Mark fine as paid (admin marks loan's fine as paid by setting to 0)
  async markFinePaid(loanId: string) {
    try {
      const { data, error } = await supabase
        .from('library_loans')
        .update({ fine: 0 })
        .eq('id', loanId)
        .select()
        .single()
      
      if (error) throw error
      
      console.log(`Fine marked as paid: loan=${loanId}`)
      
      return data as LibraryLoan
    } catch (err: any) {
      console.error('Error marking fine as paid:', err)
      throw err
    }
  },

  // Return a book (admin marks as returned)
  // Updates returned_at to TODAY and calculates fine if late
  // Fine calculation: (late_days × 25) rupees
  // Handles null dates safely
  async returnBook(loanId: string) {
    try {
      // Get the loan to check due_date
      const { data: loan, error: loanError } = await supabase
        .from('library_loans')
        .select('due_date, returned_at')
        .eq('id', loanId)
        .single()
      
      if (loanError) throw loanError
      if (!loan) throw new Error('Loan not found')
      
      // Check if already returned
      if (loan.returned_at) {
        throw new Error('Book is already returned')
      }

      const returned_at = new Date().toISOString().split('T')[0] // TODAY
      
      // Calculate fine safely (handle null dates)
      let fine = 0
      if (loan.due_date) {
        const dueDate = new Date(loan.due_date)
        const returnDate = new Date(returned_at)
        
        // Only calculate fine if returned after due date
        if (returnDate > dueDate) {
          const daysLate = Math.ceil(
            (returnDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)
          )
          fine = Math.max(0, daysLate * FINE_PER_DAY) // 25 rupees per day
        }
      }

      // Update loan record with returned_at and fine
      const { data: updatedLoan, error: updateError } = await supabase
        .from('library_loans')
        .update({
          returned_at,
          fine,
          updated_at: new Date().toISOString()
        })
        .eq('id', loanId)
        .select()
        .single()

      if (updateError) throw updateError
      
      console.log(`Book returned: loan=${loanId}, fine=${fine}`)
      
      return updatedLoan as LibraryLoan
    } catch (err: any) {
      console.error('Error returning book:', err)
      throw err
    }
  },

  // Calculate overdue fine for a loan (utility function)
  calculateFine(dueDateStr: string, returnedAtStr: string): number {
    if (!returnedAtStr || !dueDateStr) {
      return 0 // No fine if dates are null
    }

    const dueDate = new Date(dueDateStr)
    const returnedDate = new Date(returnedAtStr)

    if (returnedDate <= dueDate) {
      return 0 // No fine if returned on time
    }

    const daysLate = Math.ceil(
      (returnedDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)
    )

    return Math.max(0, daysLate * FINE_PER_DAY)
  }
}

