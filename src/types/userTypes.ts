import { UserRole } from 'types/authTypes';

export type User = {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
};

export type CreateUserDTO = {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  role: UserRole;
  mustChangePassword: boolean;
};

export type UpdateUserDTO = {
  firstName: string;
  lastName: string;
  role: UserRole;
};

export type ResetPasswordDTO = {
  email: string;
  newPassword: string;
  mustChangePassword: boolean;
};
