import { Schema, model } from "mongoose";
import { IResources, ISlot, ResourceType, Status } from "./resouce.interface";

const slotSchema = new Schema<ISlot>(
  {
    startTime: { type: Number, required: true },
    endTime: { type: Number, required: true },
  },
  { _id: false },
);

const resourceSchema = new Schema<IResources>(
  {
    type: { type: String, enum: ResourceType, required: true },
    capacity: { type: Number, required: true },
    hourlyRate: { type: Number, required: true },
    status: { type: String, enum: Status, default: Status.ACTIVE },
    spaceId: { type: Schema.Types.ObjectId, ref: "Space", required: true },
    image: { type: String, required: true },
    slots: { type: [slotSchema], default: [] },
  },
  { timestamps: true },
);

export const Resource = model<IResources>("Resource", resourceSchema);
