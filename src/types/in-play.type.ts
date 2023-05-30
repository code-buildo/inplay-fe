import { ScoreType } from "./score.type";
import { LeagueType } from "./league.type";
import { ParticipantType } from "./participant.type";

export interface InPlayType {
  id: number;
  sport_id: number;
  league_id: number;
  season_id: number;
  stage_id: number;
  group_id: number;
  aggregate_id: number;
  round_id: number;
  state_id: number;
  venue_id: number;
  name: string;
  starting_at: Date;
  result_info?: string;
  leg: string;
  details: null;
  length: number;
  placeholder: boolean;
  has_odds: boolean;
  starting_at_timestamp: number;
  league: LeagueType;
  scores: ScoreType[];
  participants: ParticipantType[];
}
