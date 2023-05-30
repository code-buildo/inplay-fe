import { CountryType } from "./country.type";

export interface LeagueType {
  id: number;
  sport_id: number;
  country_id: number;
  name: string;
  active: boolean;
  short_code: string;
  image_path: string;
  type: string;
  sub_type: string;
  last_played_at: Date;
  category: number;
  has_jerseys: boolean;
  country: CountryType;
}
