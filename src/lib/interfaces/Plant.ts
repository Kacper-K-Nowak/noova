/* eslint-disable no-unused-vars */
import { OrganizationEnum } from '@/lib/dto/UserData';

export interface Plant {
  address: string;
  director: number;
  dn: string;
  name: string;
  nip: string;
  phone: string;
  qualityTechnican: number;
  shortcut: OrganizationEnum;
  status: string;
  werks: plantSapEnum;
  id: number;
}

export enum plantSapEnum {
  PL = 'ZI01',
  DE = 'BI01',
  SR = 'NS01'
}

export enum PlantLanguageEnum {
  PL = 'PL',
  DE = 'DE',
  EN = 'EN',
  FR = 'FR',
  HU = 'HU',
  ES = 'ES',
  CS = 'CS',
  SH = 'SH',
  PT = 'PT',
  NL = 'NL',
  IT = 'IT'
}
