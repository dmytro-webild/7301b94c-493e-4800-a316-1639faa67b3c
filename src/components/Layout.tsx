import { Outlet } from "react-router-dom";
import SiteNavbar from "@/components/ui/SiteNavbar";
import SiteFooter from "@/components/ui/SiteFooter";
import ScrollToTop from "@/components/ui/ScrollToTop";

export default function Layout() {
  return (
    <div className="relative isolate flex min-h-svh flex-col bg-[#FFFFFF] text-[#111111]">
      <ScrollToTop />
      <SiteNavbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
