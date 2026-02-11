import { scalekit } from "@/lib/Scalekit";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const redirectURL = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`;
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");
    if (!code) {
      return NextResponse.json(
        { message: "In Login Callback Code Is Not Found", success: false },
        { status: 401 },
      );
    }

    const session = await scalekit.authenticateWithCode(code, redirectURL);
    console.log(session);
    const response = NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}`,
    );

    response.cookies.set("token", session.accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      secure: false,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "login callback error", success: false },
      { status: 500 },
    );
  }
}
