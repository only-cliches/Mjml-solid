import type { JSX } from "@solidjs/web";
import { renderToString } from "@solidjs/web";

export async function renderToMjml(email: JSX.Element): Promise<string> {
  if (typeof email == "undefined" || email == null) return "";
  return renderToString(() => email, {});
}
