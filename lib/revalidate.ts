import "server-only";
import { revalidatePath } from "next/cache";

/** After an admin edit: rebuild every public page so the change shows straight away. */
export function refreshWebsite() {
  revalidatePath("/[locale]/[[...slug]]", "page");
}
