export interface ESGGoal {
  id: number
  name: string
  description?: string
  goal_type: 'environmental' | 'social' | 'governance'
  target_value: number
  current_value: number
  unit?: string
  deadline?: string
  state: 'draft' | 'in_progress' | 'achieved' | 'missed'
  assigned_to?: { id: number; name: string }
  department_id?: { id: number; name: string }
  parent_id?: { id: number; name: string }
  company_id?: { id: number; name: string }
}

export interface ESGChallenge {
  id: number
  name: string
  description?: string
  challenge_type: string
  start_date: string
  end_date: string
  scoring_method: 'manual' | 'automated'
  goal_value?: number
  points_reward: number
  state: 'draft' | 'active' | 'completed'
  participation_count: number
  company_id?: { id: number; name: string }
}

export interface CSR {
  id: number
  name: string
  description?: string
  activity_type: string
  location?: string
  scheduled_date: string
  max_participants?: number
  points_reward: number
  state: 'draft' | 'confirmed' | 'completed' | 'cancelled'
  organizer_id?: { id: number; name: string }
  participation_count: number
}

export interface Policy {
  id: number
  name: string
  description?: string
  policy_type: string
  version: string
  effective_date: string
  mandatory: boolean
  state: 'draft' | 'active' | 'archived'
  department_id?: { id: number; name: string }
  acknowledgement_count: number
}

export interface Badge {
  id: number
  name: string
  description?: string
  badge_type: string
  level: 'bronze' | 'silver' | 'gold' | 'platinum'
  auto_award: boolean
  challenge_id?: { id: number; name: string }
  assignment_count?: number
}

export interface Reward {
  id: number
  name: string
  description?: string
  reward_type: string
  points_required: number
  stock_qty: number
  active: boolean
  redemption_count?: number
}

export interface CarbonRecord {
  id: number
  record_date: string
  source_type: string
  quantity: number
  uom_id?: { id: number; name: string }
  carbon_factor?: number
  carbon_footprint: number
  state: 'draft' | 'confirmed'
  employee_id?: { id: number; name: string }
  department_id?: { id: number; name: string }
}

export interface DashboardStats {
  active_challenges: number
  upcoming_csr: number
  total_goals: number
  achieved_goals: number
  total_points_earned: number
  badges_earned: number
  department_scores: { department: string; score: number }[]
  carbon_trend: { month: string; footprint: number }[]
}
