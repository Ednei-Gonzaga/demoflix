export abstract class TMDBCredit {
  adult!: boolean;
  gender!: number;
  id!: number;
  known_for_department!: string;
  name!: string;
  original_name!: string;
  popularity!: number;
  profile_path!: string | null;
  credit_id!: string;
}

export interface TMDBCast extends TMDBCredit {
  character: string;
  order: number;
}

export interface TMDBCrew extends TMDBCredit {
  department: string;
  job: string;
}

export interface TMDBCredits {
  id: number;
  cast: TMDBCast[];
  crew: TMDBCrew[];
}

export interface TMDBCastResume{
  id: number,
  name: string
}