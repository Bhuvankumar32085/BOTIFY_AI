import connectDB from "@/lib/connectDB";
import Setting from "@/model/setting.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { ownerId, bussnesssName, supportEmail, knowledge } =
      await req.json();

    if (!ownerId) {
      return NextResponse.json(
        {
          message: `OwnerId Are Required`,
          success: false,
        },
        { status: 400 },
      );
    }

    const setting = await Setting.findOneAndUpdate(
      { ownerId },
      {
        ownerId,
        bussnesssName,
        supportEmail,
        knowledge,
      },
      { new: true, upsert: true }, //upsert :true ka matlab DB me h to update kr do nahi h to error na deke create kr do
    );

    return NextResponse.json(
      { message: "Setting Create successfully", setting, success: true },
      { status: 200 },
    );
  } catch (error) {
    console.error(" Setting Create Server Error:", error);
    return NextResponse.json(
      { message: "Setting Create Server error", success: false },
      { status: 500 },
    );
  }
}

