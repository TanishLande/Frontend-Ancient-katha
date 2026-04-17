"use client"
import Footer from "@/components/footer";
import Navbar from "@/components/navabr";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-layout">
      <Navbar />

        {children}
      <Footer />

      <style jsx global>{`
        .dashboard-layout {
          min-height: 100vh;
          background: #0f0500;
          display: flex;
          flex-direction: column;
        }

        .dashboard-main {
          flex: 1;
          padding-top: 70px; /* Account for fixed navbar */
        }
      `}</style>
    </div>
  );
}