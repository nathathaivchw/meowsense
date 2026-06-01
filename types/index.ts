export type HungerStatus = "Full" | "Normal" | "Hungry";
export type MoodStatus = "Happy" | "Neutral" | "Sad";
export type EnergyStatus = "Energetic" | "Normal" | "Tired";
export type CatAction = "feed" | "play" | "pet" | "sleep";

export interface Cat {
  id: string;
  user_id: string;
  name: string;
  hunger: number;
  mood: number;
  energy: number;
  created_at: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  cat_id: string;
  action: CatAction;
  before_hunger: number;
  before_mood: number;
  before_energy: number;
  after_hunger: number;
  after_mood: number;
  after_energy: number;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  cat_id: string;
  user_message: string;
  cat_response: string;
  created_at: string;
}

export interface CatStatus {
  hunger: HungerStatus;
  mood: MoodStatus;
  energy: EnergyStatus;
}

export interface FoodRecommendation {
  name: string;
  emoji: string;
  reason: string;
}

export interface ActionResult {
  success: boolean;
  message: string;
  cat?: Cat;
}

export type SortOrder = "asc" | "desc";
export type FilterAction = CatAction | "all";
