import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const cook = await cookies();
    cook.delete("token");
    return NextResponse.json(
      { message: "Logout Successfully", success: true },
      { status: 200 },
    );
  } catch (error) {
    console.error("Logout error:", error);

    return NextResponse.json(
      { message: "Logout failed", success: false },
      { status: 500 },
    );
  }
}
