export type UserRole = 'student' | 'teacher' | 'admin'

export type ApprovalStatus = 'requested' | 'issued'

export interface Profile {
  id: string
  role: UserRole
  is_approved: boolean
  interests: string[]
  average_score: number
}

export interface EventItem {
  id: string
  title: string
  description: string
  created_by: string
  is_approved: boolean
}

export interface CampusUser {
  id: string
  name: string
  role: UserRole
  isApproved: boolean
}

export interface LibraryRequest {
  id: string
  student_id: string
  book_name: string
  status: ApprovalStatus
}

export interface StudentFeedCard {
  id: string
  title: string
  description: string
}

export type NoticeStatus = 'draft' | 'published' | 'archived'

export interface TeacherNotice {
  id: string
  teacher_id: string
  title: string
  message: string
  status: NoticeStatus
  published_at: string | null
  created_at: string
}

export interface TeacherEvent {
  id: string
  teacher_id: string
  title: string
  description: string | null
  event_date: string
  created_at: string
}

export type ScheduleType = 'class' | 'exam' | 'activity'

export interface TeacherSchedule {
  id: string
  teacher_id: string
  title: string
  description: string | null
  schedule_type: ScheduleType
  start_time: string
  end_time: string
  reminder_minutes: number
  created_at: string
}

