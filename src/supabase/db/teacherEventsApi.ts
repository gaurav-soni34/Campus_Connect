import { supabase } from '../../lib/supabaseClient'
import type { TeacherEvent } from '../../types'

const eventSelect =
  'id, teacher_id, title, description, event_date, created_at'

export type TeacherEventInsert = {
  teacher_id: string
  title: string
  description?: string
  event_date: string
}

export const teacherEventsApi = {
  async createEvent(payload: TeacherEventInsert): Promise<TeacherEvent> {
    const { data, error } = await supabase
      .from('teacher_events')
      .insert([payload])
      .select(eventSelect)
      .single()
    if (error) throw error
    return data as TeacherEvent
  },

  async getTeacherEvents(teacherId: string): Promise<TeacherEvent[]> {
    const { data, error } = await supabase
      .from('teacher_events')
      .select(eventSelect)
      .eq('teacher_id', teacherId)
      .order('event_date', { ascending: true })
    if (error) throw error
    return data as TeacherEvent[]
  },

  async getUpcomingEvents(): Promise<TeacherEvent[]> {
    const today = new Date().toISOString().split('T')[0]
    const { data, error } = await supabase
      .from('teacher_events')
      .select(eventSelect)
      .gte('event_date', today)
      .order('event_date', { ascending: true })
    if (error) throw error
    return data as TeacherEvent[]
  },

  async getAllEvents(): Promise<TeacherEvent[]> {
    const { data, error } = await supabase
      .from('teacher_events')
      .select(eventSelect)
      .order('event_date', { ascending: true })
    if (error) throw error
    return data as TeacherEvent[]
  },

  async updateEvent(
    id: string,
    updates: Partial<Pick<TeacherEvent, 'title' | 'description' | 'event_date'>>
  ): Promise<TeacherEvent> {
    const { data, error } = await supabase
      .from('teacher_events')
      .update(updates)
      .eq('id', id)
      .select(eventSelect)
      .single()
    if (error) throw error
    return data as TeacherEvent
  },

  async deleteEvent(id: string): Promise<void> {
    const { error } = await supabase
      .from('teacher_events')
      .delete()
      .eq('id', id)
    if (error) throw error
  },
}


