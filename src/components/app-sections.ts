export interface NavItem {
  title: string
  url: string
  icon: string
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const sections: NavSection[] = [
  {
    title: "Application",
    items: [
      { title: "Dashboard", url: "/", icon: "Home" },
      { title: "Users", url: "/users", icon: "Users" },
      { title: "Products", url: "/products", icon: "ShoppingCart" },
      { title: "Reports", url: "/reports", icon: "FileText" },
      { title: "Analytics", url: "/analytics", icon: "BarChart3" },
    ],
  },
  {
    title: "Settings",
    items: [
      { title: "General", url: "/settings/general", icon: "Settings" },
      { title: "Account", url: "/settings/account", icon: "Users" },
    ],
  },
]
