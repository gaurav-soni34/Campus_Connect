import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './routes/ProtectedRoute'
import { RoleProtectedRoute } from './routes/RoleProtectedRoute'
import { MainLayout } from './components/MainLayout'
import { LandingPage } from './pages/LandingPage'
import { DashboardPage } from './pages/DashboardPage'
import { LibraryPage } from './pages/LibraryPage'
import { CommunityPage } from './pages/CommunityPage'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { CreateExamPage } from './pages/CreateExamPage'
import { GiveExamPage } from './pages/GiveExamPage'
import { GiveExamResultPage } from './pages/GiveExamResultPage'
import { TeacherExamResultsPage } from './pages/TeacherExamResultsPage'
import { AdminLibraryPage } from './pages/AdminLibraryPage'
import { StudentLibraryPage } from './pages/StudentLibraryPage'
import { TeacherNoticesPage } from './pages/TeacherNoticesPage'
import { TeacherEventsPage } from './pages/TeacherEventsPage'
import { StudentNoticesPage } from './pages/StudentNoticesPage'
import { StudentEventsPage } from './pages/StudentEventsPage'
import { TeacherSchedulePage } from './pages/TeacherSchedulePage'
import { StudentSchedulePage } from './pages/StudentSchedulePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Routes with Layout */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<LandingPage />} />
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route
            path="/student/community"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <CommunityPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/teacher/community"
            element={
              <RoleProtectedRoute allowedRoles={['teacher']}>
                <CommunityPage />
              </RoleProtectedRoute>
            }
          />

          {/* Teacher Routes */}
          <Route
            path="/teacher/exams"
            element={
              <RoleProtectedRoute allowedRoles={['teacher']}>
                <CreateExamPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/teacher/exams/:examId/results"
            element={
              <RoleProtectedRoute allowedRoles={['teacher']}>
                <TeacherExamResultsPage />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/teacher/notices"
            element={
              <RoleProtectedRoute allowedRoles={['teacher']}>
                <TeacherNoticesPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/teacher/events"
            element={
              <RoleProtectedRoute allowedRoles={['teacher']}>
                <TeacherEventsPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/teacher/schedule"
            element={
              <RoleProtectedRoute allowedRoles={['teacher']}>
                <TeacherSchedulePage />
              </RoleProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student/exams"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <GiveExamPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/student/exams/:examId"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <GiveExamPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/student/results/:examId"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <GiveExamResultPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/student/library"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <StudentLibraryPage />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/student/notices"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <StudentNoticesPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/student/events"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <StudentEventsPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/student/schedule"
            element={
              <RoleProtectedRoute allowedRoles={['student']}>
                <StudentSchedulePage />
              </RoleProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/library"
            element={
              <RoleProtectedRoute allowedRoles={['admin']}>
                <AdminLibraryPage />
              </RoleProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

