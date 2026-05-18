import { Header } from "./_components/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full min-h-screen flex flex-col pt-18">
      <Header />
      <div className="max-w-7xl w-full flex-1 flex flex-col not-first:mx-auto px-[5%] py-10">
        {children}
      </div>
    </div>
  );
}
