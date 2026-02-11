import { scalekit } from "@/lib/Scalekit";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const redirectURL = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`;
  try {
    const url = scalekit.getAuthorizationUrl(redirectURL);
    console.log(url);
    return NextResponse.redirect(url);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "login error", success: false },
      { status: 500 },
    );
  }
}
