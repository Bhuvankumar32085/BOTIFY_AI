import mongoose from "mongoose";

export interface ISetting {
  _id?: mongoose.Types.ObjectId;
  ownerId: string;
  bussnesssName?: string;
  supportEmail?: string;
  knowledge?: string;
}

const settingSchema = new mongoose.Schema<ISetting>(
  {
    ownerId: {
      type: String,
      required: true,
      unique: true,
    },
    bussnesssName: {
      type: String,
      trim: true,
    },
    supportEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    knowledge: {
      type: String,
    },
  },
  { timestamps: true },
);

const Setting =
  mongoose.models.Setting || mongoose.model<ISetting>("Setting", settingSchema);

export default Setting;
