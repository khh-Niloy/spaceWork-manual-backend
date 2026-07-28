import { Types } from "mongoose";

export enum ResourceType {
  DESK = "DESK",
  MEETING_ROOM = "MEETING_ROOM",
  CABIN = "CABIN",
}

export enum Status {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export interface ISlot {
  startTime: number;
  endTime: number;
}

export interface IResources {
  type: ResourceType;
  capacity: number;
  hourlyRate: number;
  status: Status;
  spaceId: Types.ObjectId;
  image: string;
  slots: ISlot[];
}
