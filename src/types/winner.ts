export interface Winner {
  id: number;
  wins: number;
  time: number;
}

export interface WinnerWithCar {
  id: number;
  wins: number;
  time: number;
  name: string;
  color: string;
}

export interface GetWinnersParams {
  page: number;
  limit: number;
  sort?: WinnersSortField;
  order?: SortOrder;
}

export interface SaveWinnerParams {
  id: number;
  time: number;
}

export type WinnersSortField = 'wins' | 'time';

export type SortOrder = 'ASC' | 'DESC';
