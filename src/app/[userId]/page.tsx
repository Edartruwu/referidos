import LeadForm from "@/components/sendleadform";

export default async function Page({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  return (
    <main>
      <LeadForm lead_id={userId} />
    </main>
  );
}
