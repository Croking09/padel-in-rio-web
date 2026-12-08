import LigaNav from "@/features/league/components/liga-nav";

export default function LigaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LigaNav />
      {children}
    </>
  );
}
