export enum Roles {
  MEMBER = "MEMBER",
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
}

export interface IUser {
  name: string;
  image: string;
  phone: string;
  address: string;
  email: string;
  password: string;
  role: Roles;
  isBlocked: boolean;
  isDeleted: boolean;
}
