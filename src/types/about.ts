export type ITeamMember = {
  id: number;
  name: string;
  role: string | null;
  image?: string | null | any;
};

export type TeamListResponse = { data: ITeamMember[] };
export type TeamItemResponse = { data: ITeamMember };
