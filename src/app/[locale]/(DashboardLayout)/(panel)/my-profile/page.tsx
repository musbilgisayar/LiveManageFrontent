//src/app/[locale]/(DashboardLayout)/(panel)/my-profile/page.tsx
import MyProfileView from "@/modules/profile/views/MyProfileView";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { locale } = await params;

  return <MyProfileView locale={locale} mode="self" />;
}