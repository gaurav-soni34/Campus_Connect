import { supabase } from '../../lib/supabaseClient'

export type LibraryRequest = {
  id: string
  student_id: string
  book_id?: string | null
  book_name: string
  status: 'requested' | 'issued' | 'rejected' | 'pending' | 'received'
  created_at: string
  profile?: {
    full_name?: string
  }
  book?: {
    id: string
    title: string
    author: string
  }
}

export type LibraryRequestInsert = {
  student_id: string
  book_id: string | null
  book_name: string
}

// SELECT for manual requests
const manualRequestSelect = 'id, student_id, book_id, book_name, status, created_at'


export const libraryRequestsApi = {

  // -------------------------------------
  // NORMAL BOOK REQUEST (from book list)
  // -------------------------------------
  async requestBook(studentId: string, bookId: string, bookName: string) {
    try {
      const { data, error } = await supabase
        .from('library_requests')
        .insert([{
          student_id: studentId,
          book_id: bookId,
          book_name: bookName,
          status: 'requested'
        }])
        .select('id, student_id, book_id, book_name, status, created_at')
        .single()

      if (error) throw error
      return data as LibraryRequest

    } catch (err: any) {
      console.error('Error requesting book:', err)
      throw err
    }
  },

  // -------------------------------------
  // GET STUDENT REQUESTS
  // -------------------------------------
  async getStudentRequests(studentId: string) {
    try {
      const { data, error } = await supabase
        .from('library_requests')
        .select('*')
        .eq('student_id', studentId)
        .order('created_at', { ascending: false })

      if (error) throw error
      return data as LibraryRequest[]

    } catch (err: any) {
      console.error('Error fetching student requests:', err)
      throw err
    }
  },

  // -------------------------------------
  // PENDING (ADMIN)
  // -------------------------------------
  async getPendingRequests() {
    try {
      const { data, error } = await supabase
        .from('library_requests')
        .select(`
          *,
           profiles:student_id(name),
          library_books:book_id(id, title, author)
        `)
        .eq('status', 'requested')
        .order('created_at', { ascending: true })

      if (error) throw error

      return (data || []).map((req: any) => ({
        ...req,
        book: req.library_books || null
      })) as LibraryRequest[]

    } catch (err: any) {
      console.error('Error fetching pending requests:', err)
      throw err
    }
  },

  // -------------------------------------
  // ISSUE A BOOK (ADMIN)
  // -------------------------------------
  async issueBook(requestId: string, dueDateDays: number = 14) {
    try {
      const { data: request, error: requestError } = await supabase
        .from('library_requests')
        .select('student_id, book_id')
        .eq('id', requestId)
        .single()

      if (requestError) throw requestError
      if (!request.book_id) throw new Error('Invalid book_id')

      const issued_at = new Date()
      const due_date = new Date(issued_at.getTime() + dueDateDays * 86400000)

      const issuedDateStr = issued_at.toISOString().split('T')[0]
      const dueDateStr = due_date.toISOString().split('T')[0]

      // Create loan
      const { error: loanError } = await supabase
        .from('library_loans')
        .insert([{
          student_id: request.student_id,
          book_id: request.book_id,
          issued_at: issuedDateStr,
          due_date: dueDateStr,
          returned_at: null,
          fine: 0
        }])

      if (loanError) throw loanError

      // Update request status
      const { data, error } = await supabase
        .from('library_requests')
        .update({ status: 'issued' })
        .eq('id', requestId)
        .select()
        .single()

      if (error) throw error
      return data as LibraryRequest

    } catch (err: any) {
      console.error('Error issuing book:', err)
      throw err
    }
  },

  // -------------------------------------
  // REJECT REQUEST (ADMIN)
  // -------------------------------------
  async rejectBook(requestId: string) {
    try {
      const { data, error } = await supabase
        .from('library_requests')
        .update({ status: 'rejected' })
        .eq('id', requestId)
        .select()
        .single()

      if (error) throw error
      return data as LibraryRequest

    } catch (err: any) {
      console.error('Error rejecting book:', err)
      throw err
    }
  },

  // -------------------------------------
  // MANUAL REQUEST (Student enters book name manually)
  // -------------------------------------
  async createManualRequest(studentId: string, bookName: string) {
    try {
      if (!bookName.trim()) throw new Error('Book name cannot be empty')

      const { data, error } = await supabase
        .from('library_requests')
        .insert([{
          student_id: studentId,
          book_id: null,  // IMPORTANT
          book_name: bookName.trim(),
          status: 'pending'
        }])
        .select(`${manualRequestSelect}, profiles:student_id(name)`)
        .single()

      if (error) throw error
      return data as LibraryRequest

    } catch (err: any) {
      console.error('Error creating manual request:', err)
      throw err
    }
  },

  // -------------------------------------
  // GET STUDENT'S MANUAL REQUESTS
  // -------------------------------------
  async getStudentManualRequests(studentId: string) {
    try {
      const { data, error } = await supabase
        .from('library_requests')
        .select(`${manualRequestSelect}, profiles:student_id(name)`)
        .eq('student_id', studentId)
        .is('book_id', null)
        .in('status', ['pending', 'received'])
        .order('created_at', { ascending: false })

      if (error) throw error
      return data as LibraryRequest[]

    } catch (err: any) {
      console.error('Error fetching manual requests:', err)
      throw err
    }
  },

  // -------------------------------------
  // ADMIN – VIEW MANUAL REQUESTS
  // -------------------------------------
  async getAdminManualRequests() {
    try {
      const { data, error } = await supabase
        .from('library_requests')
        .select(`${manualRequestSelect}, profiles:student_id(name)`)
        .eq('status', 'pending')
        .is('book_id', null)
        .order('created_at', { ascending: true })

      if (error) throw error
      return data as LibraryRequest[]

    } catch (err: any) {
      console.error('Error fetching admin manual requests:', err)
      throw err
    }
  },

  // -------------------------------------
  // ADMIN APPROVES MANUAL REQUEST
  // -------------------------------------
  async approveManualRequest(requestId: string) {
    try {
      const { data, error } = await supabase
        .from('library_requests')
        .update({ status: 'received' })
        .eq('id', requestId)
        .select(`${manualRequestSelect}, profiles:student_id(name)`)
        .single()

      if (error) throw error
      return data as LibraryRequest

    } catch (err: any) {
      console.error('Error approving manual request:', err)
      throw err
    }
  }
}
