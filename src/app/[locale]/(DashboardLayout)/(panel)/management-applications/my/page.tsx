// src/app/[locale]/(DashboardLayout)/(panel)/management-applications/my/page.tsx
// Başvuranın kendi başvuruları. Bu sayfa olmadan /my adresi [id] detay route'una düşüyordu.

import ManagementApplicationListView from "@/modules/management-applications/views/ManagementApplicationListView";

export default function MyManagementApplicationsPage() {
  return <ManagementApplicationListView />;
}
