// import { supabase } from '../../lib/supabaseClient'
// import type { NoticeStatus, TeacherNotice } from '../../types'

// const noticeSelect =
//   'id, teacher_id, title, message, status, published_at, created_at'

// export type TeacherNoticeInsert = {
//   teacher_id: string
//   title: string
//   message: string
//   status?: NoticeStatus
// }

// export type TeacherNoticeUpdate = Partial<
//   Pick<TeacherNotice, 'title' | 'message' | 'status'>
// >

// const withPublishFields = (payload: TeacherNoticeInsert | TeacherNoticeUpdate) => {
//   if (!payload.status) return payload
//   if (payload.status === 'published') {
//     return { ...payload, published_at: new Date().toISOString() }
//   }
//   if ('published_at' in payload) {
//     // leave as is if explicitly provided
//     return payload
//   }
//   return { ...payload, published_at: null }
// }

// export const teacherNoticesApi = {
//   async getTeacherNotices(teacherId: string): Promise<TeacherNotice[]> {
//     const { data, error } = await supabase
//       .from('teacher_notices')
//       .select(noticeSelect)
//       .eq('teacher_id', teacherId)
//       .order('created_at', { ascending: false })
//     if (error) throw error
//     return data as TeacherNotice[]
//   },

//   async createNotice(payload: TeacherNoticeInsert): Promise<TeacherNotice> {
//     const body = withPublishFields({
//       status: 'draft',
//       ...payload,
//     })
//     const { data, error } = await supabase
//       .from('teacher_notices')
//       .insert([body])
//       .select(noticeSelect)
//       .single()
//     if (error) throw error
//     return data as TeacherNotice
//   },

//   async updateNotice(
//     id: string,
//     updates: TeacherNoticeUpdate
//   ): Promise<TeacherNotice> {
//     const body = withPublishFields(updates)
//     const { data, error } = await supabase
//       .from('teacher_notices')
//       .update(body)
//       .eq('id', id)
//       .select(noticeSelect)
//       .single()
//     if (error) throw error
//     return data as TeacherNotice
//   },

//   async deleteNotice(id: string): Promise<void> {
//     const { error } = await supabase.from('teacher_notices').delete().eq('id', id)
//     if (error) throw error
//   },

//   async getPublishedNotices(): Promise<TeacherNotice[]> {
//     const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
//     const { data, error } = await supabase
//       .from('teacher_notices')
//       .select(noticeSelect)
//       .eq('status', 'published')
//       .gte('created_at', sevenDaysAgo)
//       .order('published_at', { ascending: false, nullsLast: false })
//       .order('created_at', { ascending: false })
//     if (error) throw error
//     return (data as TeacherNotice[]) ?? []
//   },

//   async getLatestActiveNotice(): Promise<TeacherNotice | null> {
//     const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
//     const { data, error } = await supabase
//       .from('teacher_notices')
//       .select(noticeSelect)
//       .eq('status', 'published')
//       .gte('created_at', sevenDaysAgo)
//       .order('published_at', { ascending: false, nullsLast: false })
//       .order('created_at', { ascending: false })
//       .limit(1)
//       .maybeSingle()
//     if (error) throw error
//     return (data as TeacherNotice) ?? null
//   },
// }



import { supabase } from '../../lib/supabaseClient'
import type { NoticeStatus, TeacherNotice } from '../../types'

const noticeSelect =
  'id, teacher_id, title, message, status, published_at, created_at'

export type TeacherNoticeInsert = {
  teacher_id: string
  title: string
  message: string
  status?: NoticeStatus
  published_at?: string | null
}

export type TeacherNoticeUpdate = Partial<
  Pick<TeacherNotice, 'title' | 'message' | 'status' | 'published_at'>
>

const withPublishFields = (payload: TeacherNoticeInsert | TeacherNoticeUpdate) => {
  // If status explicitly provided we handle published_at accordingly.
  // If status is omitted (create path) we will default to 'draft' at call-site.
  if (!('status' in payload) || payload.status === undefined) {
    // no status provided — leave payload as-is, caller will set default
    return payload
  }

  // status provided
  if (payload.status === 'published') {
    // ensure published_at exists
    return { ...payload, published_at: (payload as any).published_at ?? new Date().toISOString() }
  }

  // status is not 'published' — if published_at key exists keep it, otherwise null it
  if ('published_at' in payload) {
    return payload
  }

  return { ...payload, published_at: null }
}

export const teacherNoticesApi = {
  async getTeacherNotices(teacherId: string): Promise<TeacherNotice[]> {
    const { data, error } = await supabase
      .from('teacher_notices')
      .select(noticeSelect)
      .eq('teacher_id', teacherId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return (data as TeacherNotice[]) ?? []
  },

  async createNotice(payload: TeacherNoticeInsert): Promise<TeacherNotice> {
    // Default status to 'draft' if not provided
    const body = withPublishFields({
      status: payload.status ?? 'draft',
      ...payload,
    })
    const { data, error } = await supabase
      .from('teacher_notices')
      .insert([body])
      .select(noticeSelect)
      .single()
    if (error) throw error
    return data as TeacherNotice
  },

  async updateNotice(
    id: string,
    updates: TeacherNoticeUpdate
  ): Promise<TeacherNotice> {
    const body = withPublishFields(updates)
    const { data, error } = await supabase
      .from('teacher_notices')
      .update(body)
      .eq('id', id)
      .select(noticeSelect)
      .single()
    if (error) throw error
    return data as TeacherNotice
  },

  async deleteNotice(id: string): Promise<void> {
    const { error } = await supabase.from('teacher_notices').delete().eq('id', id)
    if (error) throw error
  },

  async getPublishedNotices(): Promise<TeacherNotice[]> {
    // Show published notices from last 7 days (by created_at or published_at)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const { data, error } = await supabase
      .from('teacher_notices')
      .select(noticeSelect)
      .eq('status', 'published')
      .gte('created_at', sevenDaysAgo)
      .order('published_at', { ascending: false, nullsLast: false })
      .order('created_at', { ascending: false })
    if (error) throw error
    return (data as TeacherNotice[]) ?? []
  },

  async getLatestActiveNotice(): Promise<TeacherNotice | null> {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const { data, error } = await supabase
      .from('teacher_notices')
      .select(noticeSelect)
      .eq('status', 'published')
      .gte('created_at', sevenDaysAgo)
      .order('published_at', { ascending: false, nullsLast: false })
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
    if (error) throw error
    return (data as TeacherNotice) ?? null
  },
}
