import Sidebar from "@/components/shared/Sidebar";

export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className='min-h-dvh sm:flex sm/:gap-4'>
      <Sidebar />
      {children}
    </main>
  );
}
