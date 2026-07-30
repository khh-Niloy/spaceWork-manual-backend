import { model, Schema, Types } from "mongoose";
import { ISpace, IStatus } from "./space.interface";

const spaceSchema = new Schema<ISpace>(
  {
    name: { type: String, require: true, trim: true },
    image: { type: [String], default: [] },
    status: { type: String, enum: IStatus, default: IStatus.ACTIVE },
    address: { type: String, require: true, trim: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

export const Space = model<ISpace>("Space", spaceSchema);
