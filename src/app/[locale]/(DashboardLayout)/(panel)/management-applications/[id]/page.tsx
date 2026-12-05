import ManagementApplicationDetailView
  from "@/modules/management-applications/views/ManagementApplicationDetailView";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({
  params,
}: Props) {

  const { id } =
    await params;

  return (
    <ManagementApplicationDetailView
      applicationId={id}
    />
  );
}