import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AdminLayout } from "@/components/pages/admin/AdminLayout";

export const metadata: Metadata = {
  title: "Админ-панель",
  description: "Административный интерфейс Klimat72."
};

interface AdminRootLayoutProps {
  children: ReactNode;
}

export default function AdminRootLayout({ children }: AdminRootLayoutProps) {
  return <AdminLayout>{children}</AdminLayout>;
}
