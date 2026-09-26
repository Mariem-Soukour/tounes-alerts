import { AnnouncementComposer } from "@/components/admin/AnnouncementComposer";

export default function AnnouncementsPage() {
  return (
    <main className="p-6">
      <h1 className="mb-6 text-3xl font-bold">Announcements</h1>
      <AnnouncementComposer />
    </main>
  );
}
