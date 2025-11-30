import { useState, useEffect } from 'react'
import { libraryBooksApi, type LibraryBook } from '../supabase/db/libraryBooksApi'
import { libraryLoansApi } from '../supabase/db/libraryLoansApi'
import { libraryRequestsApi, type LibraryRequest } from '../supabase/db/libraryRequestsApi'
import { useSessionUser } from './useRole'

export const useLibraryBooks = () => {
  const [books, setBooks] = useState<LibraryBook[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true)
        const data = await libraryBooksApi.getAllBooks()
        setBooks(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [])

  return { books, loading, error, refetch: () => location.reload() }
}

export const useAvailableBooks = () => {
  const [books, setBooks] = useState<LibraryBook[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true)
        const data = await libraryBooksApi.getAvailableBooks()
        setBooks(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [])

  return { books, loading, error }
}

// Get student's book requests (pending, issued, rejected)
export const useStudentRequests = () => {
  const { id: studentId } = useSessionUser()
  const [requests, setRequests] = useState<LibraryRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!studentId) return

    const fetchRequests = async () => {
      try {
        setLoading(true)
        const data = await libraryRequestsApi.getStudentRequests(studentId)
        setRequests(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [studentId])

  const requestBook = async (bookId: string, bookName: string) => {
    try {
      setError(null)
      const newRequest = await libraryRequestsApi.requestBook(studentId!, bookId, bookName)
      // Immediately add to local state for real-time UI update
      setRequests([newRequest, ...requests])
      console.log('Request added to state:', newRequest)
      return newRequest
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to request book'
      setError(errorMsg)
      console.error('RequestBook error:', err)
      throw err
    }
  }

  return { requests, loading, error, requestBook }
}

// Get student's active loans (currently issued books)
export const useStudentLoans = () => {
  const { id: studentId } = useSessionUser()
  const [loans, setLoans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!studentId) return

    const fetchLoans = async () => {
      try {
        setLoading(true)
        const data = await libraryLoansApi.getStudentActiveLoans(studentId)
        setLoans(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchLoans()
  }, [studentId])

  return { loans, loading, error }
}

// Get student's loan history
export const useStudentLoanHistory = () => {
  const { id: studentId } = useSessionUser()
  const [history, setHistory] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!studentId) return

    const fetchHistory = async () => {
      try {
        setLoading(true)
        const data = await libraryLoansApi.getStudentLoanHistory(studentId)
        setHistory(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [studentId])

  return { history, loading, error }
}

// Get student's unpaid fines
export const useStudentFines = () => {
  const { id: studentId } = useSessionUser()
  const [fines, setFines] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!studentId) return

    const fetchFines = async () => {
      try {
        setLoading(true)
        const data = await libraryLoansApi.getStudentUnpaidFines(studentId)
        setFines(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchFines()
  }, [studentId])

  const markPaid = async (loanId: string) => {
    try {
      await libraryLoansApi.markFinePaid(loanId)
      const updated = await libraryLoansApi.getStudentUnpaidFines(studentId!)
      setFines(updated)
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  return { fines, loading, error, markPaid }
}

// Admin: Get all pending requests
export const usePendingRequests = () => {
  const [requests, setRequests] = useState<LibraryRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true)
        const data = await libraryRequestsApi.getPendingRequests()
        setRequests(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [])

  const issueBook = async (requestId: string, dueDateDays?: number) => {
    try {
      await libraryRequestsApi.issueBook(requestId, dueDateDays)
      const updated = await libraryRequestsApi.getPendingRequests()
      setRequests(updated)
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  return { requests, loading, error, issueBook, refetch: () => location.reload() }
}

// Admin: Get all active loans
export const useActiveLoans = () => {
  const [loans, setLoans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        setLoading(true)
        const data = await libraryLoansApi.getAllActiveLoans()
        setLoans(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchLoans()
  }, [])

  return { loans, loading, error, refetch: () => location.reload() }
}

// Admin: Get overdue loans
export const useOverdueLoans = () => {
  const [loans, setLoans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        setLoading(true)
        const data = await libraryLoansApi.getOverdueLoans()
        setLoans(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchLoans()
  }, [])

  return { loans, loading, error }
}

// Admin: Get unpaid fines
export const useUnpaidFines = () => {
  const [fines, setFines] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFines = async () => {
      try {
        setLoading(true)
        const data = await libraryLoansApi.getUnpaidFines()
        setFines(data)
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchFines()
  }, [])

  const markPaid = async (loanId: string) => {
    try {
      await libraryLoansApi.markFinePaid(loanId)
      const updated = await libraryLoansApi.getUnpaidFines()
      setFines(updated)
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  return { fines, loading, error, markPaid, refetch: () => location.reload() }
}
