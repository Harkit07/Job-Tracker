import ApplicationDetailPage from "./application-detail-page";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <ApplicationDetailPage params={params} />;
}
