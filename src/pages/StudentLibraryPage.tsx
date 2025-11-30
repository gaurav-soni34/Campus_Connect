import { useState, useEffect, useCallback } from 'react'
import { AlertCircle } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { libraryRequestsApi, type LibraryRequest } from '../supabase/db/libraryRequestsApi'
import { libraryLoansApi } from '../supabase/db/libraryLoansApi'
import { libraryBooksApi, type LibraryBook } from '../supabase/db/libraryBooksApi'
import { useSessionUser } from '../hooks/useRole'
export const StudentLibraryPage = () => {
  const { id: studentId } = useSessionUser()
  const [activeTab, setActiveTab] = useState<'request' | 'my-books' | 'history'>('request')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Form state for requesting a book
  const [selectedBook, setSelectedBook] = useState<string>('')
  const [requesting, setRequesting] = useState(false)
  const [availableBooks, setAvailableBooks] = useState<LibraryBook[]>([])
  
  // Manual request state
  const [manualBookName, setManualBookName] = useState<string>('')
  const [submittingManual, setSubmittingManual] = useState(false)
  const [pendingManualRequests, setPendingManualRequests] = useState<LibraryRequest[]>([])
  const [receivedManualRequests, setReceivedManualRequests] = useState<LibraryRequest[]>([])
  
  // Requests, loans, and fines
  const [pendingRequests, setPendingRequests] = useState<LibraryRequest[]>([])
  const [rejectedRequests, setRejectedRequests] = useState<LibraryRequest[]>([])
  const [currentLoans, setCurrentLoans] = useState<any[]>([])
  const [loanHistory, setLoanHistory] = useState<any[]>([])
  const [unpaidFines, setUnpaidFines] = useState<any[]>([])

  const handleManualRequestUpdate = useCallback((request: LibraryRequest) => {
    if (!['pending', 'received'].includes(request.status)) {
      return
    }

    setPendingManualRequests((prev) => {
      const withoutCurrent = prev.filter((req) => req.id !== request.id)
      if (request.status === 'pending') {
        return [request, ...withoutCurrent]
      }
      return withoutCurrent
    })

    setReceivedManualRequests((prev) => {
      const withoutCurrent = prev.filter((req) => req.id !== request.id)
      if (request.status === 'received') {
        return [request, ...withoutCurrent]
      }
      return withoutCurrent
    })
  }, [])

  useEffect(() => {
    if (studentId) {
      loadData()
    }
  }, [studentId])

  useEffect(() => {
    if (!studentId) return

    const channel = supabase
      .channel(`manual-requests-${studentId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'library_requests',
          filter: `student_id=eq.${studentId}`,
        },
        (payload) => {
          const request = payload.new as LibraryRequest | null
          if (request) {
            handleManualRequestUpdate(request)
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'library_requests',
          filter: `student_id=eq.${studentId}`,
        },
        (payload) => {
          const request = payload.new as LibraryRequest | null
          if (request) {
            handleManualRequestUpdate(request)
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [studentId, handleManualRequestUpdate])

  const loadData = async () => {
    if (!studentId) return
    try {
      setLoading(true)
      setError(null)
      
      // Load all books for request dropdown (students can request any book from library_books)
      const books = await libraryBooksApi.getAllBooks()
      setAvailableBooks(books)
      
      // Load student requests
      const requests = await libraryRequestsApi.getStudentRequests(studentId)
      setPendingRequests(requests.filter(r => r.status === 'requested'))
      setRejectedRequests(requests.filter(r => r.status === 'rejected'))
      
      // Load current loans
      const loans = await libraryLoansApi.getStudentActiveLoans(studentId)
      setCurrentLoans(loans)
      
      // Load loan history
      const history = await libraryLoansApi.getStudentLoanHistory(studentId)
      setLoanHistory(history)
      
      // Load unpaid fines
      const fines = await libraryLoansApi.getStudentUnpaidFines(studentId)
      setUnpaidFines(fines)
      
      // Load manual requests
      const manualRequests = await libraryRequestsApi.getStudentManualRequests(studentId)
      setPendingManualRequests(manualRequests.filter(r => r.status === 'pending'))
      setReceivedManualRequests(manualRequests.filter(r => r.status === 'received'))
    } catch (err: any) {
      setError(err.message || 'Failed to load data')
      console.error('Error loading library data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRequestBook = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!studentId || !selectedBook.trim()) return
    
    try {
      setRequesting(true)
      const book = availableBooks.find(b => b.id === selectedBook)
      if (!book) throw new Error('Book not found')
      
      await libraryRequestsApi.requestBook(studentId, book.id, book.title)
      setSelectedBook('')
      await loadData()
      alert('Book request submitted successfully!')
    } catch (err: any) {
      alert('Failed to request book: ' + err.message)
    } finally {
      setRequesting(false)
    }
  }

  const handleManualRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!studentId || !manualBookName.trim()) return
    
    try {
      setSubmittingManual(true)
      const manualRequest = await libraryRequestsApi.createManualRequest(studentId, manualBookName)
      setManualBookName('')
      handleManualRequestUpdate(manualRequest)
      alert('Manual book request submitted successfully!')
    } catch (err: any) {
      alert('Failed to submit manual request: ' + err.message)
    } finally {
      setSubmittingManual(false)
    }
  }

  const filteredCurrentLoans = currentLoans.filter(
    (loan: any) =>
      (loan.book?.title || '').toLowerCase().includes(search.toLowerCase())
  )

  const filteredHistory = loanHistory.filter(
    (loan: any) =>
      (loan.book?.title || '').toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Library
        </h1>
        <div className="text-center py-8">Loading...</div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Library
      </h1>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-lg p-4">
          <p className="text-sm text-blue-600 dark:text-blue-300 font-medium">
            Pending Requests
          </p>
          <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
            {pendingRequests.length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-lg p-4">
          <p className="text-sm text-green-600 dark:text-green-300 font-medium">
            Currently Borrowed
          </p>
          <p className="text-2xl font-bold text-green-900 dark:text-green-100">
            {currentLoans.length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-lg p-4">
          <p className="text-sm text-purple-600 dark:text-purple-300 font-medium">
            Total Transactions
          </p>
          <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
            {loanHistory.length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 rounded-lg p-4">
          <p className="text-sm text-red-600 dark:text-red-300 font-medium">
            Unpaid Fines
          </p>
          <p className="text-2xl font-bold text-red-900 dark:text-red-100">
            ₹{unpaidFines.reduce((sum, f) => sum + (f.fine || 0), 0)}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
        {[
          { id: 'request', label: 'Request Book' },
          { id: 'my-books', label: 'My Books' },
          { id: 'history', label: 'History' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'request' | 'my-books' | 'history')}
            className={`px-4 py-2 font-medium border-b-2 transition ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'request' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 max-w-2xl">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Request a Book
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Select a book from our library. The admin will review your request and issue it if available.
            </p>
            <form onSubmit={handleRequestBook} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Book
                </label>
                <select
                  value={selectedBook}
                  onChange={(e) => setSelectedBook(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choose a book --</option>
                  {availableBooks.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.title} by {book.author}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={requesting || !selectedBook}
                className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 font-medium"
              >
                {requesting ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </div>

          {/* Pending requests section */}
          {pendingRequests.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Your Pending Requests ({pendingRequests.length})
              </h3>
              <div className="space-y-2">
                {pendingRequests.map(req => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg"
                  >
                    <p className="font-medium text-gray-900 dark:text-white">{req.book_name}</p>
                    <p className="text-sm text-yellow-600 dark:text-yellow-300">
                      Requested {new Date(req.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rejected requests section */}
          {rejectedRequests.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Rejected Requests ({rejectedRequests.length})
              </h3>
              <div className="space-y-2">
                {rejectedRequests.map(req => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900 rounded-lg"
                  >
                    <p className="font-medium text-gray-900 dark:text-white">{req.book_name}</p>
                    <p className="text-sm text-red-600 dark:text-red-300">
                      Rejected {new Date(req.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Manual Book Request Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 max-w-2xl">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Request a Book by Name
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Enter the name of a book you'd like to request. The admin will review your request.
            </p>
            <form onSubmit={handleManualRequest} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Enter Book Name
                </label>
                <input
                  type="text"
                  value={manualBookName}
                  onChange={(e) => setManualBookName(e.target.value)}
                  placeholder="Enter book name..."
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={submittingManual || !manualBookName.trim()}
                className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 font-medium"
              >
                {submittingManual ? 'Submitting...' : 'Request'}
              </button>
            </form>
          </div>

          {/* Pending Manual Requests section */}
          {pendingManualRequests.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Pending Requests ({pendingManualRequests.length})
              </h3>
              <div className="space-y-2">
                {pendingManualRequests.map(req => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg"
                  >
                    <p className="font-medium text-gray-900 dark:text-white">{req.book_name}</p>
                    <p className="text-sm text-yellow-600 dark:text-yellow-300">
                      Requested {new Date(req.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Received Manual Requests section */}
          {receivedManualRequests.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Received Books ({receivedManualRequests.length})
              </h3>
              <div className="space-y-2">
                {receivedManualRequests.map(req => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg"
                  >
                    <p className="font-medium text-gray-900 dark:text-white">{req.book_name}</p>
                    <p className="text-sm text-green-600 dark:text-green-300">
                      Received {new Date(req.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'my-books' && (
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Search by book name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          {currentLoans.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                You haven't borrowed any books yet
              </p>
              <button
                onClick={() => setActiveTab('request')}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg"
              >
                Request a Book
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredCurrentLoans.map((loan: any) => {
                const dueDate = new Date(loan.due_date)
                const daysLeft = Math.ceil((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                const isOverdue = daysLeft < 0
                
                return (
                  <div
                    key={loan.id}
                    className={`bg-white dark:bg-gray-800 rounded-lg shadow p-4 ${
                      isOverdue ? 'border-l-4 border-red-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                          {loan.book?.title || 'N/A'}
                        </h3>
                        <div className="space-y-1 text-sm">
                          <p className="text-gray-600 dark:text-gray-400">
                            Author: {loan.book?.author || 'N/A'}
                          </p>
                          <p className="text-gray-600 dark:text-gray-400">
                            Issued: {new Date(loan.issued_at).toLocaleDateString()}
                          </p>
                          <p
                            className={`font-medium ${
                              isOverdue
                                ? 'text-red-600'
                                : daysLeft < 3
                                  ? 'text-yellow-600'
                                  : 'text-green-600'
                            }`}
                          >
                            Due: {dueDate.toLocaleDateString()}
                            {isOverdue && ` (${Math.abs(daysLeft)} days overdue)`}
                            {!isOverdue && ` (${daysLeft} days left)`}
                          </p>
                        </div>
                      </div>
                      {isOverdue && loan.fine && loan.fine > 0 && (
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2 text-red-600 dark:text-red-400">
                            <AlertCircle size={16} />
                            <span className="text-sm font-medium">Fine</span>
                          </div>
                          <p className="text-2xl font-bold text-red-600">
                            ₹{loan.fine}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Search by book name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          {loanHistory.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">
                No transaction history
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredHistory.map((loan: any) => (
                <div
                  key={loan.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow p-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        Book
                      </p>
                      <p className="text-gray-900 dark:text-white font-semibold">
                        {loan.book?.title || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        Status
                      </p>
                      <p className={`text-sm font-semibold ${
                        loan.returned_at ? 'text-green-600' : 'text-blue-600'
                      }`}>
                        {loan.returned_at ? 'Returned' : 'Active'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        Issued
                      </p>
                      <p className="text-gray-900 dark:text-white">
                        {new Date(loan.issued_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        Due Date
                      </p>
                      <p className="text-gray-900 dark:text-white">
                        {new Date(loan.due_date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        Fine
                      </p>
                      <p
                        className={`font-semibold ${
                          loan.fine && loan.fine > 0
                            ? 'text-red-600'
                            : 'text-gray-900 dark:text-white'
                        }`}
                      >
                        ₹{loan.fine || '0'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

