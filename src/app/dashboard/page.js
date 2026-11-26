
import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import UserProfile from "../components/UserProfile";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <UserProfile />
    </div>
  );
}
