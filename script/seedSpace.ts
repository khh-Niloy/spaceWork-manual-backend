import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import { connectMongoose } from "../src/app/lib/connectMongoose";
import { Space } from "../src/app/modules/admin/space/space.model";
import { IStatus } from "../src/app/modules/admin/space/space.interface";
import { User } from "../src/app/modules/user/user.model";
import { Roles } from "../src/app/modules/user/user.interface";
import { envVars } from "../src/app/config/env";

const sampleSpaces = [
  {
    name: "Gulshan Tech Hub & Lounge",
    address: "House 12, Road 5, Block SE(C), Gulshan-1, Dhaka-1212",
    image: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174",
    ],
    status: IStatus.ACTIVE,
  },
  {
    name: "Banani WorkLoft & Studio",
    address: "Plot 45, Road 11, Block D, Banani, Dhaka-1213",
    image: [
      "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2",
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4",
    ],
    status: IStatus.ACTIVE,
  },
  {
    name: "Motijheel Financial Center Space",
    address: "Level 8, City Centre, 90/1 Motijheel C/A, Dhaka-1000",
    image: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
    ],
    status: IStatus.ACTIVE,
  },
  {
    name: "Dhanmondi Creative CoWorking",
    address: "House 28, Road 7/A, Dhanmondi R/A, Dhaka-1209",
    image: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    ],
    status: IStatus.ACTIVE,
  },
  {
    name: "Uttara Innovation Zone",
    address: "Sector 3, Road 7, House 14, Uttara, Dhaka-1230",
    image: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c",
    ],
    status: IStatus.ACTIVE,
  },
  {
    name: "Kawran Bazar Enterprise Suite",
    address: "12 Karwan Bazar C/A, Tejgaon, Dhaka-1215",
    image: [
      "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2",
    ],
    status: IStatus.INACTIVE,
  },
];

const seedAdminAndSpaceData = async () => {
  try {
    console.log("Connecting to database...");
    await connectMongoose();

    // 1. Check or seed Admin User
    let admin = await User.findOne({ role: Roles.ADMIN });

    if (!admin) {
      console.log("👤 No Admin user found. Seeding a new Admin user...");
      const hashedPassword = await bcryptjs.hash(
        "admin123",
        Number(envVars.BCRYPT_SALT_ROUND || 10),
      );

      admin = await User.create({
        name: "Dhaka Space Admin",
        email: "admin@spacework.com",
        password: hashedPassword,
        role: Roles.ADMIN,
        phone: "+8801712345678",
        address: "Gulshan-1, Dhaka-1212",
        isBlocked: false,
        isDeleted: false,
      });

      console.log(`✅ Admin user created successfully: ${admin.email} (${admin._id})`);
    } else {
      console.log(`👤 Using existing Admin user: ${admin.name} (${admin.email} - ID: ${admin._id})`);
    }

    const ownerId = admin._id;

    // 2. Map sample spaces with Admin ownerId
    const spacesToInsert = sampleSpaces.map((space) => ({
      ...space,
      ownerId,
    }));

    console.log("Inserting space data assigned to Admin...");
    const result = await Space.insertMany(spacesToInsert);
    console.log(`✅ Successfully inserted ${result.length} space entries for Admin (${admin.email})!`);
  } catch (error) {
    console.error("❌ Error during seeding:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed.");
    process.exit(0);
  }
};

seedAdminAndSpaceData();
