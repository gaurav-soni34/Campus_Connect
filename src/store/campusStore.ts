import { create } from 'zustand'
import type { CampusUser, EventItem, LibraryRequest } from '../types'

type CampusStore = {
  users: CampusUser[]
  events: EventItem[]
  libraryRequests: LibraryRequest[]
  toggleUserApproval: (id: string) => CampusUser | undefined
  toggleEventApproval: (id: string) => EventItem | undefined
  addEventDraft: (payload: Pick<EventItem, 'title' | 'description' | 'created_by'>) => void
  addLibraryRequest: (book: string) => void
}

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

export const useCampusStore = create<CampusStore>((set) => ({
  users: [
    { id: 'u-admin', name: 'Alicia (Admin)', role: 'admin', isApproved: true },
    { id: 'u-teacher', name: 'Dr. Rivera', role: 'teacher', isApproved: true },
    { id: 'u-student1', name: 'Aarav Kapoor', role: 'student', isApproved: false },
    { id: 'u-student2', name: 'Leo Zhang', role: 'student', isApproved: true },
  ],
  events: [
    {
      id: 'e-ai',
      title: 'AI Colloquium',
      description: 'Weekly fireside focused on applied Generative AI research.',
      created_by: 'u-teacher',
      is_approved: true,
    },
    {
      id: 'e-hack',
      title: 'Mini Hackday',
      description: 'Campus-wide ideation sprint with industry mentors.',
      created_by: 'u-teacher',
      is_approved: false,
    },
  ],
  libraryRequests: [
    {
      id: 'lr-1',
      student_id: 'u-student2',
      book_name: 'Designing Data-Intensive Applications',
      status: 'issued',
    },
  ],
  toggleUserApproval: (id) => {
    let updatedUser: CampusUser | undefined
    set((state) => ({
      users: state.users.map((user) => {
        if (user.id === id) {
          updatedUser = { ...user, isApproved: !user.isApproved }
          return updatedUser
        }
        return user
      }),
    }))
    return updatedUser
  },
  toggleEventApproval: (id) => {
    let updatedEvent: EventItem | undefined
    set((state) => ({
      events: state.events.map((event) => {
        if (event.id === id) {
          updatedEvent = { ...event, is_approved: !event.is_approved }
          return updatedEvent
        }
        return event
      }),
    }))
    return updatedEvent
  },
  addEventDraft: ({ title, description, created_by }) =>
    set((state) => ({
      events: [
        {
          id: uid(),
          title,
          description,
          created_by,
          is_approved: false,
        },
        ...state.events,
      ],
    })),
  addLibraryRequest: (book) =>
    set((state) => ({
      libraryRequests: [
        {
          id: uid(),
          student_id: 'mock-student',
          book_name: book,
          status: 'requested',
        },
        ...state.libraryRequests,
      ],
    })),
}))

