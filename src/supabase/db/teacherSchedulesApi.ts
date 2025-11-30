import { supabase } from '../../lib/supabaseClient'
import type { ScheduleType, TeacherSchedule } from '../../types'

const scheduleSelect =
  'id, teacher_id, title, description, schedule_type, start_time, end_time, reminder_minutes, created_at'

export type TeacherScheduleInsert = {
  teacher_id: string
  title: string
  description?: string
  schedule_type: ScheduleType
  start_time: string
  end_time: string
  reminder_minutes?: number
}

export type TeacherScheduleUpdate = Partial<
  Pick<
    TeacherSchedule,
    'title' | 'description' | 'schedule_type' | 'start_time' | 'end_time' | 'reminder_minutes'
  >
>

export const teacherSchedulesApi = {
  async getTeacherSchedules(teacherId: string): Promise<TeacherSchedule[]> {
    const { data, error } = await supabase
      .from('teacher_schedules')
      .select(scheduleSelect)
      .eq('teacher_id', teacherId)
      .order('start_time', { ascending: true })
    if (error) throw error
    return (data as TeacherSchedule[]) ?? []
  },

  async createSchedule(payload: TeacherScheduleInsert): Promise<TeacherSchedule> {
    const { data, error } = await supabase
      .from('teacher_schedules')
      .insert([
        {
          reminder_minutes: payload.reminder_minutes ?? 0,
          ...payload,
        },
      ])
      .select(scheduleSelect)
      .single()
    if (error) throw error
    return data as TeacherSchedule
  },

  async updateSchedule(id: string, updates: TeacherScheduleUpdate): Promise<TeacherSchedule> {
    const { data, error } = await supabase
      .from('teacher_schedules')
      .update(updates)
      .eq('id', id)
      .select(scheduleSelect)
      .single()
    if (error) throw error
    return data as TeacherSchedule
  },

  async deleteSchedule(id: string): Promise<void> {
    const { error } = await supabase.from('teacher_schedules').delete().eq('id', id)
    if (error) throw error
  },

  async getAllSchedules(): Promise<TeacherSchedule[]> {
    const { data, error } = await supabase
      .from('teacher_schedules')
      .select(scheduleSelect)
      .order('start_time', { ascending: true })
    if (error) throw error
    return (data as TeacherSchedule[]) ?? []
  },
}

