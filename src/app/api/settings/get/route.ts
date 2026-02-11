import connectDB from "@/lib/connectDB";
import Setting from "@/model/setting.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { ownerId } = await req.json();

    if (!ownerId) {
      return NextResponse.json(
        {
          message: `OwnerId Are Required`,
          success: false,
        },
        { status: 400 },
      );
    }

    const setting = await Setting.findOne({ ownerId });

    return NextResponse.json(
      { message: "Setting GET successfully", setting, success: true },
      { status: 200 },
    );
  } catch (error) {
    console.error(" Setting GET Server Error:", error);
    return NextResponse.json(
      { message: "Setting GET Server error", success: false },
      { status: 500 },
    );
  }
}
