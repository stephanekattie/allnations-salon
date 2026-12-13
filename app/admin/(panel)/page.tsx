import { redirect } from "next/navigation";

// Bookings will become the start page in step 2.
export default function AdminHome() {
  redirect("/admin/services");
}
