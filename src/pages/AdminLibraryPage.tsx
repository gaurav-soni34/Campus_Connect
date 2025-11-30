import { useState, useEffect } from 'react'
import { Search, CheckCircle, AlertCircle } from 'lucide-react'
import { libraryRequestsApi, type LibraryRequest } from '../supabase/db/libraryRequestsApi'
import { libraryLoansApi } from '../supabase/db/libraryLoansApi'
import { libraryBooksApi, type LibraryBook } from '../supabase/db/libraryBooksApi'

type Tab = 'requests' | 'issued-books' | 'fines' | 'manual-requests'

export const AdminLibraryPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>('requests')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showIssueDueDate, setShowIssueDueDate] = useState<string | null>(null)
  const [issueDueDate, setIssueDueDate] = useState<number>(14)
  const [allBooks, setAllBooks] = useState<LibraryBook[]>([])
  
  // Pending requests (filter status='requested')
  const [pendingRequests, setPendingRequests] = useState<LibraryRequest[]>([])
  // Issued loans (from library_loans where returned_at IS NULL)
  const [issuedLoans, setIssuedLoans] = useState<any[]>([])
  // Unpaid fines (from library_loans where fine > 0)
  const [unpaidFines, setUnpaidFines] = useState<any[]>([])
  // Manual requests (status='pending', no book_id)
  const [manualRequests, setManualRequests] = useState<LibraryRequest[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Load all books for book lookup
      const books = await libraryBooksApi.getAllBooks()
      setAllBooks(books)
      
      // Load pending requests
      const requests = await libraryRequestsApi.getPendingRequests()
      setPendingRequests(requests)
      
      // Load active loans (issued books)
      const loans = await libraryLoansApi.getAllActiveLoans()
      setIssuedLoans(loans)
      
      // Load unpaid fines
      const fines = await libraryLoansApi.getUnpaidFines()
      setUnpaidFines(fines)
      
      // Load manual requests
      const manual = await libraryRequestsApi.getAdminManualRequests()
      setManualRequests(manual)
    } catch (err: any) {
      setError(err.message || 'Failed to load data')
      console.error('Error loading library data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleIssueBook = async (requestId: string, bookName: string) => {
    try {
      // Find the book ID by name
      const book = allBooks.find(b => b.title === bookName)
      if (!book) {
        throw new Error('Book not found')
      }

      await libraryRequestsApi.issueBook(requestId, issueDueDate)
      setShowIssueDueDate(null)
      setIssueDueDate(14)
      await loadData()
    } catch (err: any) {
      alert('Failed to issue book: ' + err.message)
    }
  }

  const handleReturnBook = async (loanId: string) => {
    try {
      // Use libraryLoansApi.returnBook to mark book as returned
      // This will update returned_at and calculate fine automatically
      await libraryLoansApi.returnBook(loanId)
      await loadData()
    } catch (err: any) {
      alert('Failed to return book: ' + err.message)
    }
  }

  const handleMarkFinePaid = async (loanId: string) => {
    try {
      await libraryLoansApi.markFinePaid(loanId)
      await loadData()
    } catch (err: any) {
      alert('Failed to mark fine as paid: ' + err.message)
    }
  }

  const handleRejectBook = async (requestId: string) => {
    try {
      await libraryRequestsApi.rejectBook(requestId)
      await loadData()
    } catch (err: any) {
      alert('Failed to reject book: ' + err.message)
    }
  }

  const handleApproveManualRequest = async (requestId: string) => {
    try {
      await libraryRequestsApi.approveManualRequest(requestId)
      setManualRequests((prev) => prev.filter((req) => req.id !== requestId))
      alert('Manual request approved successfully!')
    } catch (err: any) {
      alert('Failed to approve manual request: ' + err.message)
    }
  }

  const filteredRequests = pendingRequests.filter(
    (req: LibraryRequest) =>
      req.book_name.toLowerCase().includes(search.toLowerCase()) ||
      (req.profile?.full_name || req.student_id).toLowerCase().includes(search.toLowerCase())
  )

  const filteredIssuedBooks = issuedLoans.filter(
    (loan: any) =>
      (loan.book?.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (loan.profile?.full_name || loan.student_id).toLowerCase().includes(search.toLowerCase())
  )

  const filteredFines = unpaidFines.filter(
    (fine: any) =>
      (fine.book?.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (fine.profile?.full_name || fine.student_id).toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Library Management
        </h1>
        <div className="text-center py-8">Loading...</div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Library Management
      </h1>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
        {[
          { id: 'requests', label: 'Book Requests' },
          { id: 'issued-books', label: 'Issued Books' },
          { id: 'fines', label: 'Fine Management' },
          { id: 'manual-requests', label: 'Manual Requests' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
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
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by book name or student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          {filteredRequests.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">
                {pendingRequests.length === 0 ? 'No book requests' : 'No requests match your search'}
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredRequests.map((request: LibraryRequest) => (
                <div
                  key={request.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow p-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Book</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {request.book_name}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Student</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {request.profile?.full_name || request.student_id}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                      <p className="font-semibold text-yellow-600 dark:text-yellow-400">
                        Pending
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Requested</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {new Date(request.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      {showIssueDueDate === request.id ? (
                        <div className="space-y-2">
                          <input
                            type="number"
                            min="1"
                            max="365"
                            value={issueDueDate}
                            onChange={(e) => setIssueDueDate(parseInt(e.target.value) || 14)}
                            placeholder="Days"
                            className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                          />
                          <div className="flex gap-1">
                            <button
                              onClick={() => handleIssueBook(request.id, request.book_name)}
                              className="flex-1 px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setShowIssueDueDate(null)}
                              className="flex-1 px-2 py-1 bg-gray-300 text-gray-900 rounded hover:bg-gray-400 text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setShowIssueDueDate(request.id)
                              setIssueDueDate(14)
                            }}
                            className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                          >
                            Issue
                          </button>
                          <button
                            onClick={() => handleRejectBook(request.id)}
                            className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'issued-books' && (
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by book name or student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          {filteredIssuedBooks.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">No issued books</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredIssuedBooks.map((loan: any) => {
                const dueDate = new Date(loan.due_date)
                const isOverdue = new Date().toISOString().split('T')[0] > loan.due_date
                
                return (
                  <div
                    key={loan.id}
                    className={`bg-white dark:bg-gray-800 rounded-lg shadow p-4 ${
                      isOverdue ? 'border-l-4 border-red-500' : ''
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Book</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {loan.book?.title || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Student</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {loan.profile?.full_name || loan.student_id}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Due Date</p>
                        <p className={`font-semibold ${
                          isOverdue ? 'text-red-600' : 'text-gray-900 dark:text-white'
                        }`}>
                          {dueDate.toLocaleDateString()}
                          {isOverdue && <span className="ml-2 text-red-600">(Overdue)</span>}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Issued</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {new Date(loan.issued_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => handleReturnBook(loan.id)}
                          className="px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                        >
                          Return
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'fines' && (
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by book name or student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <p className="text-sm opacity-90">Total Unpaid Fines</p>
              <p className="text-3xl font-bold">
                ₹{unpaidFines.reduce((sum, f) => sum + (f.fine || 0), 0)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <p className="text-sm opacity-90">Pending Fines</p>
              <p className="text-3xl font-bold">{unpaidFines.length}</p>
            </div>
          </div>

          {filteredFines.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">
                {unpaidFines.length === 0 ? 'No unpaid fines' : 'No fines match your search'}
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredFines.map((fine: any) => (
                <div
                  key={fine.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <AlertCircle size={20} className="text-red-500" />
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {fine.book?.title || 'N/A'}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Student: {fine.profile?.full_name || fine.student_id}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Returned: {fine.returned_at ? new Date(fine.returned_at).toLocaleDateString() : 'Not returned'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-red-600 mb-2">
                      ₹{fine.fine || 0}
                    </p>
                    <button
                      onClick={() => handleMarkFinePaid(fine.id)}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-2"
                    >
                      <CheckCircle size={16} />
                      Mark Paid
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'manual-requests' && (
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by book name or student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          {manualRequests.filter((req: LibraryRequest) =>
            req.book_name.toLowerCase().includes(search.toLowerCase()) ||
            (req.profile?.full_name || req.student_id).toLowerCase().includes(search.toLowerCase())
          ).length === 0 ? (
            <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-500 dark:text-gray-400">
                {manualRequests.length === 0 ? 'No manual book requests' : 'No requests match your search'}
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {manualRequests
                .filter((req: LibraryRequest) =>
                  req.book_name.toLowerCase().includes(search.toLowerCase()) ||
                  (req.profile?.full_name || req.student_id).toLowerCase().includes(search.toLowerCase())
                )
                .map((request: LibraryRequest) => (
                  <div
                    key={request.id}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow p-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Book Name</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {request.book_name}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Student</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {request.profile?.full_name || request.student_id}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                        <p className="font-semibold text-yellow-600 dark:text-yellow-400">
                          Pending
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {new Date(request.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => handleApproveManualRequest(request.id)}
                          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                        >
                          Accept
                        </button>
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

