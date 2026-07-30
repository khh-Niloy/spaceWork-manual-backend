import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { connectMongoose } from "../src/app/lib/connectMongoose";
import { Space } from "../src/app/modules/admin/space/space.model";
import { Resource } from "../src/app/modules/admin/resources/resources.model";
import { ResourceType, Status } from "../src/app/modules/admin/resources/resouce.interface";

const seedResourceData = async () => {
  try {
    console.log("Connecting to database...");
    await connectMongoose();

    // 1. Find spaces by name or ID
    let bananiSpace = await Space.findOne({ name: "Banani WorkLoft & Studio" });
    if (!bananiSpace) {
      bananiSpace = await Space.findById("6a672397fb485af458aa41a3");
    }

    let gulshanSpace = await Space.findOne({ name: "Gulshan Tech Hub & Lounge" });
    if (!gulshanSpace) {
      gulshanSpace = await Space.findById("6a672397fb485af458aa41a2");
    }

    if (!bananiSpace) {
      throw new Error("Banani WorkLoft & Studio space not found in DB.");
    }
    if (!gulshanSpace) {
      throw new Error("Gulshan Tech Hub & Lounge space not found in DB.");
    }

    console.log(`Found Banani Space ID: ${bananiSpace._id}`);
    console.log(`Found Gulshan Space ID: ${gulshanSpace._id}`);

    // Resources to insert
    const resourcesToInsert = [
      // 2 Resources under Banani Space
      {
        type: ResourceType.DESK,
        capacity: 1,
        hourlyRate: 200,
        status: Status.ACTIVE,
        spaceId: bananiSpace._id,
        image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2",
        slots: [
          { startTime: 9, endTime: 10 },
          { startTime: 10, endTime: 11 },
          { startTime: 11, endTime: 12 },
          { startTime: 14, endTime: 15 },
          { startTime: 15, endTime: 16 },
          { startTime: 16, endTime: 17 },
        ],
      },
      {
        type: ResourceType.MEETING_ROOM,
        capacity: 8,
        hourlyRate: 1500,
        status: Status.ACTIVE,
        spaceId: bananiSpace._id,
        image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4",
        slots: [
          { startTime: 9, endTime: 10 },
          { startTime: 10, endTime: 11 },
          { startTime: 11, endTime: 12 },
          { startTime: 14, endTime: 15 },
          { startTime: 15, endTime: 16 },
          { startTime: 16, endTime: 17 },
          { startTime: 17, endTime: 18 },
        ],
      },
      // 1 Resource under Gulshan Space
      {
        type: ResourceType.CABIN,
        capacity: 4,
        hourlyRate: 1000,
        status: Status.ACTIVE,
        spaceId: gulshanSpace._id,
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
        slots: [
          { startTime: 10, endTime: 11 },
          { startTime: 11, endTime: 12 },
          { startTime: 12, endTime: 13 },
          { startTime: 14, endTime: 15 },
          { startTime: 15, endTime: 16 },
          { startTime: 16, endTime: 17 },
        ],
      },
    ];

    console.log("Inserting resource data...");
    const result = await Resource.insertMany(resourcesToInsert);

    console.log(`✅ Successfully inserted ${result.length} resources!`);
    console.log(` - 2 resources created under Banani Space (${bananiSpace.name})`);
    console.log(` - 1 resource created under Gulshan Space (${gulshanSpace.name})`);
  } catch (error) {
    console.error("❌ Error seeding resource data:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed.");
    process.exit(0);
  }
};

seedResourceData();
