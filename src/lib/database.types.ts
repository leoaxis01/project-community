export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          updated_at?: string
        }
      }
      user_roles: {
        Row: {
          id: string
          user_id: string
          role: 'student' | 'moderator' | 'admin'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          role: 'student' | 'moderator' | 'admin'
          created_at?: string
        }
        Update: {
          role?: 'student' | 'moderator' | 'admin'
        }
      }
      resources: {
        Row: {
          id: string
          title: string
          content: string
          type: 'notes' | 'labs' | 'presentations' | 'quizzes' | 'games'
          topic: string
          status: 'draft' | 'pending' | 'approved' | 'rejected'
          submitted_by: string
          file_url: string | null
          upvotes: number
          downvotes: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          type: 'notes' | 'labs' | 'presentations' | 'quizzes' | 'games'
          topic: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          submitted_by: string
          file_url?: string | null
          upvotes?: number
          downvotes?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          content?: string
          type?: 'notes' | 'labs' | 'presentations' | 'quizzes' | 'games'
          topic?: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          file_url?: string | null
          upvotes?: number
          downvotes?: number
          updated_at?: string
        }
      }
      resource_reviews: {
        Row: {
          id: string
          resource_id: string
          reviewer_id: string
          status: 'approved' | 'rejected' | 'revision_requested'
          feedback: string | null
          created_at: string
        }
        Insert: {
          id?: string
          resource_id: string
          reviewer_id: string
          status: 'approved' | 'rejected' | 'revision_requested'
          feedback?: string | null
          created_at?: string
        }
        Update: {
          status?: 'approved' | 'rejected' | 'revision_requested'
          feedback?: string | null
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          description: string
          tech_stack: string[]
          difficulty: 'beginner' | 'intermediate' | 'advanced'
          github_url: string | null
          submitted_by: string
          status: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          tech_stack: string[]
          difficulty: 'beginner' | 'intermediate' | 'advanced'
          github_url?: string | null
          submitted_by: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          description?: string
          tech_stack?: string[]
          difficulty?: 'beginner' | 'intermediate' | 'advanced'
          github_url?: string | null
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          updated_at?: string
        }
      }
      practice_problems: {
        Row: {
          id: string
          title: string
          description: string
          difficulty: 'easy' | 'medium' | 'hard'
          category: string
          test_cases: Json
          submitted_by: string
          status: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          difficulty: 'easy' | 'medium' | 'hard'
          category: string
          test_cases: Json
          submitted_by: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          description?: string
          difficulty?: 'easy' | 'medium' | 'hard'
          category?: string
          test_cases?: Json
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          updated_at?: string
        }
      }
      interview_questions: {
        Row: {
          id: string
          question: string
          answer: string | null
          company: string | null
          role: string | null
          category: string
          submitted_by: string
          status: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          question: string
          answer?: string | null
          company?: string | null
          role?: string | null
          category: string
          submitted_by: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at?: string
          updated_at?: string
        }
        Update: {
          question?: string
          answer?: string | null
          company?: string | null
          role?: string | null
          category?: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          updated_at?: string
        }
      }
      job_postings: {
        Row: {
          id: string
          title: string
          company: string
          location: string
          type: 'internship' | 'full-time' | 'part-time' | 'contract'
          description: string
          requirements: string[]
          apply_url: string
          submitted_by: string
          status: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          company: string
          location: string
          type: 'internship' | 'full-time' | 'part-time' | 'contract'
          description: string
          requirements: string[]
          apply_url: string
          submitted_by: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          company?: string
          location?: string
          type?: 'internship' | 'full-time' | 'part-time' | 'contract'
          description?: string
          requirements?: string[]
          apply_url?: string
          status?: 'draft' | 'pending' | 'approved' | 'rejected'
          updated_at?: string
        }
      }
      bookmarks: {
        Row: {
          id: string
          user_id: string
          resource_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          resource_id: string
          created_at?: string
        }
        Update: {}
      }
      votes: {
        Row: {
          id: string
          user_id: string
          resource_id: string
          vote_type: 'upvote' | 'downvote'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          resource_id: string
          vote_type: 'upvote' | 'downvote'
          created_at?: string
        }
        Update: {
          vote_type?: 'upvote' | 'downvote'
        }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}
