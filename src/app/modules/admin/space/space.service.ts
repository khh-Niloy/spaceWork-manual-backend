import { ISpace } from "./space.interface";
import { Space } from "./space.model";

const createSpace = async (payload: Partial<ISpace>) => {
  const result = await Space.create(payload);
  return result;
};
const getSingleSpace = async (id: string) => {
  const result = await Space.findById(id);
  return result;
};
const getAllSpace = async () => {
  const result = await Space.find({});
  return result;
};

const updateSpace = async (id: string, payload: Partial<ISpace>) => {
  const result = await Space.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};
const deleteSpace = async (id: string) => {
  const result = await Space.findByIdAndDelete(id);
  return result;
};

export const spaceService = {
  createSpace,
  getSingleSpace,
  getAllSpace,
  updateSpace,
  deleteSpace,
};
