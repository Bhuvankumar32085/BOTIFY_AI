import { ScalekitTokenPayload } from "./../app/types";
import { cookies } from "next/headers";
import { scalekit } from "./Scalekit";

export async function getSession() {
  try {
    const session = await cookies();
    const token = session.get("token")?.value;
    if (!token) {
      return null;
    }
    const result = (await scalekit.validateToken(
      token!,
    )) as ScalekitTokenPayload;
    const user = await scalekit.user.getUser(result.sub);
    return user;
  } catch (error) {
    console.error(error);
    return null;
  }
}
