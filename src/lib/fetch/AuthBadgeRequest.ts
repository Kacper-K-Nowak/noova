export type AuthBadgeRequest = {
  loginType: 'MIFARE' | 'UNIQUE';
  badge: string;
};
