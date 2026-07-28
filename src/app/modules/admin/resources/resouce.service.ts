import { Resource } from "./resources.model";
import { IResources } from "./resouce.interface";

const createResource = async (data: Partial<IResources>) => {
  const res = await Resource.create(data);
  return res;
};

const updateResource = async (id: string, data: IResources) => {
  const res = await Resource.findByIdAndUpdate(id, data, {
    runValidators: true,
  });
  return res;
};

const getSingleResource = async (id: string) => {
  const res = await Resource.findById(id);
  return res;
};

const deleteResource = async (id: string) => {
  const res = await Resource.findByIdAndDelete(id);
  return res;
};

const getResourceBySpaceId = async (id: string) => {
  console.log(id);
  const res = await Resource.find({ spaceId: id });
  console.log(res);
  return res;
};

export const resoucesService = {
  createResource,
  getSingleResource,
  updateResource,
  deleteResource,
  getResourceBySpaceId,
};
