import { getSession } from "@/lib/auth"
import { sections } from "./app-sections"
import { SidebarClient } from "./sidebar-client"

export async function AppSidebar() {
  const session = await getSession()

  const userData = session?.user ? {
    name: session.user.name || "User",
    email: session.user.email || "user@example.com",
    initial: session.user.name?.charAt(0) || "U"
  } : null

  return <SidebarClient sections={sections} user={userData} />
}
