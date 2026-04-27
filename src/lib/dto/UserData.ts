/* eslint-disable no-unused-vars */
export enum OrganizationEnum {
  NMAP = 'NMAP',
  NMAG = 'NMAG',
  NMAS = 'NMAS',
  NDX = 'NDX',
  NGPM = 'NGPM',
  NEMS = 'NEMS',
  NMP = 'NMP'
}

export const Plants = {
  NMAP: 1,
  NMAG: 2,
  NMAS: 3,
  NGPMG: 4,
  NGPMH: 5,
  MGPMC: 6,
  NEMS: 7,
  NDX: 8,
  NESE: 9,
  NGPMB: 10
} as const;
type Plant = (typeof Plants)[keyof typeof Plants];

export interface UserData {
  id: number;
  name: string;
  surname: string;
  mail: string;
  plant: Plant;
  organization: OrganizationEnum;
  position: string;
  department: number;
  impersonate: number | null;
}

export interface UserTokenData {
  iat: number; // Issued at: time when the token was generated
  iss: string; // Issuer
  nbf: number; // Not before
  exp: number; // Expire
  data: UserData;
}
