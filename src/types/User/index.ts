import { AccountType } from '../Account';

export type UserType = {
  _id?: string;
  username?: string;
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  token?: string;
  photo?: string;
  accountType?: string;
  phoneNumber?: string;
  account?: AccountType;
};

export type LoginType = {
  email: string;
  password: string;
};
