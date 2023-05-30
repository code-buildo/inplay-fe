import { ParticipantType } from "./participant.type";

export enum ScoreEnum {
  "2ND_HALF" = "2ND_HALF",
  "1ST_HALF" = "1ST_HALF",
  "CURRENT" = "CURRENT"
}

export interface ScoreType {
  id: number;
  fixture_id: number;
  type_id: number;
  participant_id: number;
  score: {
    goals: number;
    participant: string;
  };
  description: ScoreEnum;
  participant: ParticipantType;
}
