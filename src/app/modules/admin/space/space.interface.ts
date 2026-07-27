import { Types } from "mongoose";

export enum IStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export interface ISpace {
  name: string;
  address: string;
  image: string[];
  status: IStatus;
  ownerId: Types.ObjectId;
}
