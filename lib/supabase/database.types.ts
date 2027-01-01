
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "ai_messages": {
                  Row: {
                    "content": string,"created_at": string,"id": string,"module_id": string,"role": string,"student_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "content": string,"created_at"?: string,"id"?: string,"module_id": string,"role": string,"student_id": string
                  }
                  Update: {
                    "content"?: string,"created_at"?: string,"id"?: string,"module_id"?: string,"role"?: string,"student_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "ai_messages_module_id_fkey"
      columns: ["module_id"]
isOneToOne: false
      referencedRelation: "modules"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ai_messages_student_id_fkey"
      columns: ["student_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"answer_keys": {
                  Row: {
                    "answer": string,"explanation": string,"question_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "answer": string,"explanation": string,"question_id": string
                  }
                  Update: {
                    "answer"?: string,"explanation"?: string,"question_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "answer_keys_question_id_fkey"
      columns: ["question_id"]
isOneToOne: true
      referencedRelation: "questions"
      referencedColumns: ["id"]
    }
                  ]
                },"assignments": {
                  Row: {
                    "completed_at": string | null,"created_at": string,"due_at": string,"id": string,"kind": string,"mentor_id": string,"module_id": string,"release_at": string,"status": string,"student_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "completed_at"?: string | null,"created_at"?: string,"due_at": string,"id"?: string,"kind": string,"mentor_id": string,"module_id": string,"release_at": string,"status"?: string,"student_id": string
                  }
                  Update: {
                    "completed_at"?: string | null,"created_at"?: string,"due_at"?: string,"id"?: string,"kind"?: string,"mentor_id"?: string,"module_id"?: string,"release_at"?: string,"status"?: string,"student_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "assignments_mentor_id_student_id_fkey"
      columns: ["mentor_id","student_id"]
isOneToOne: false
      referencedRelation: "mentorships"
      referencedColumns: ["mentor_id","student_id"]
    },{
      foreignKeyName: "assignments_module_id_fkey"
      columns: ["module_id"]
isOneToOne: false
      referencedRelation: "modules"
      referencedColumns: ["id"]
    }
                  ]
                },"attempt_questions": {
                  Row: {
                    "attempt_id": string,"position": number,"question_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "attempt_id": string,"position": number,"question_id": string
                  }
                  Update: {
                    "attempt_id"?: string,"position"?: number,"question_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "attempt_questions_attempt_id_fkey"
      columns: ["attempt_id"]
isOneToOne: false
      referencedRelation: "attempts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attempt_questions_question_id_fkey"
      columns: ["question_id"]
isOneToOne: false
      referencedRelation: "questions"
      referencedColumns: ["id"]
    }
                  ]
                },"attempts": {
                  Row: {
                    "assignment_id": string,"id": string,"score_pct": number | null,"started_at": string,"submitted_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "assignment_id": string,"id"?: string,"score_pct"?: number | null,"started_at"?: string,"submitted_at"?: string | null
                  }
                  Update: {
                    "assignment_id"?: string,"id"?: string,"score_pct"?: number | null,"started_at"?: string,"submitted_at"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "attempts_assignment_id_fkey"
      columns: ["assignment_id"]
isOneToOne: true
      referencedRelation: "assignments"
      referencedColumns: ["id"]
    }
                  ]
                },"mentorships": {
                  Row: {
                    "mentor_id": string,"student_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "mentor_id": string,"student_id": string
                  }
                  Update: {
                    "mentor_id"?: string,"student_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "mentorships_mentor_id_fkey"
      columns: ["mentor_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "mentorships_student_id_fkey"
      columns: ["student_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"module_skills": {
                  Row: {
                    "module_id": string,"skill_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "module_id": string,"skill_id": string
                  }
                  Update: {
                    "module_id"?: string,"skill_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "module_skills_module_id_fkey"
      columns: ["module_id"]
isOneToOne: false
      referencedRelation: "modules"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "module_skills_skill_id_fkey"
      columns: ["skill_id"]
isOneToOne: false
      referencedRelation: "skills"
      referencedColumns: ["id"]
    }
                  ]
                },"modules": {
                  Row: {
                    "body": string,"created_at": string,"id": string,"quiz_size": number,"status": string,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"created_at"?: string,"id"?: string,"quiz_size"?: number,"status"?: string,"title": string
                  }
                  Update: {
                    "body"?: string,"created_at"?: string,"id"?: string,"quiz_size"?: number,"status"?: string,"title"?: string
                  }
                  Relationships: [
                    
                  ]
                },"notification_outbox": {
                  Row: {
                    "assignment_id": string,"claimed_at": string | null,"created_at": string,"event_type": string,"id": string,"last_error": string | null,"status": string,"tries": number
                  }
                  ComputedFields: never
                  Insert: {
                    "assignment_id": string,"claimed_at"?: string | null,"created_at"?: string,"event_type": string,"id"?: string,"last_error"?: string | null,"status"?: string,"tries"?: number
                  }
                  Update: {
                    "assignment_id"?: string,"claimed_at"?: string | null,"created_at"?: string,"event_type"?: string,"id"?: string,"last_error"?: string | null,"status"?: string,"tries"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "notification_outbox_assignment_id_fkey"
      columns: ["assignment_id"]
isOneToOne: false
      referencedRelation: "assignments"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "id": string,"name": string,"role": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id": string,"name": string,"role": string
                  }
                  Update: {
                    "id"?: string,"name"?: string,"role"?: string
                  }
                  Relationships: [
                    
                  ]
                },"questions": {
                  Row: {
                    "choices": NonNullable<Json>,"created_at": string,"id": string,"module_id": string,"prompt": string,"skill_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "choices": NonNullable<Json>,"created_at"?: string,"id"?: string,"module_id": string,"prompt": string,"skill_id": string
                  }
                  Update: {
                    "choices"?: NonNullable<Json>,"created_at"?: string,"id"?: string,"module_id"?: string,"prompt"?: string,"skill_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "questions_module_id_fkey"
      columns: ["module_id"]
isOneToOne: false
      referencedRelation: "modules"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "questions_module_id_skill_id_fkey"
      columns: ["module_id","skill_id"]
isOneToOne: false
      referencedRelation: "module_skills"
      referencedColumns: ["module_id","skill_id"]
    }
                  ]
                },"resources": {
                  Row: {
                    "id": string,"module_id": string,"position": number,"title": string,"type": string,"url": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"module_id": string,"position": number,"title": string,"type": string,"url": string
                  }
                  Update: {
                    "id"?: string,"module_id"?: string,"position"?: number,"title"?: string,"type"?: string,"url"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "resources_module_id_fkey"
      columns: ["module_id"]
isOneToOne: false
      referencedRelation: "modules"
      referencedColumns: ["id"]
    }
                  ]
                },"responses": {
                  Row: {
                    "answer": string | null,"attempt_id": string,"is_correct": boolean,"question_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "answer"?: string | null,"attempt_id": string,"is_correct": boolean,"question_id": string
                  }
                  Update: {
                    "answer"?: string | null,"attempt_id"?: string,"is_correct"?: boolean,"question_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "responses_attempt_id_question_id_fkey"
      columns: ["attempt_id","question_id"]
isOneToOne: true
      referencedRelation: "attempt_questions"
      referencedColumns: ["attempt_id","question_id"]
    }
                  ]
                },"skills": {
                  Row: {
                    "domain": string,"id": string,"name": string,"section": string
                  }
                  ComputedFields: never
                  Insert: {
                    "domain": string,"id"?: string,"name": string,"section": string
                  }
                  Update: {
                    "domain"?: string,"id"?: string,"name"?: string,"section"?: string
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            "module_review": {
                  Row: {
                    "attempt_count": number | null,"attempt_id": string,"module_id": string,"recommendation": string | null,"score_pct": number | null,"student_id": string,"submitted_at": string | null,"weak_skills": (string)[]
                  }
                  ComputedFields: never
                  Relationships: [
                    
                  ]
                }
          }
          Functions: {
            "claim_notification":
{ Args: { "p_id": string }; Returns: {
              "module_title": string,"recipient": string,"recommendation": string,"score_pct": number,"student_name": string,"tries": number,"weak_skills": (string)[]
            }[]
                           },
"finish_notification":
{ Args: { "p_error"?: string,"p_id": string,"p_tries": number }; Returns: undefined
                           },
"get_quiz_results":
{ Args: { "p_attempt_id": string }; Returns: {
              "answer": string,"choices": Json,"correct_answer": string,"explanation": string,"is_correct": boolean,"prompt": string,"question_id": string,"question_position": number,"skill": string
            }[]
                           },
"save_module":
{ Args: { "p_body": string,"p_module_id": string,"p_skill_ids": (string)[],"p_title": string }; Returns: string
                           },
"save_question":
{ Args: { "p_answer": string,"p_choices": Json,"p_explanation": string,"p_module_id": string,"p_prompt": string,"p_question_id": string,"p_skill_id": string }; Returns: string
                           },
"start_quiz":
{ Args: { "p_assignment_id": string }; Returns: string
                           },
"submit_quiz":
{ Args: { "p_answers": Json,"p_attempt_id": string }; Returns: number
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            
          }
        }
} as const
