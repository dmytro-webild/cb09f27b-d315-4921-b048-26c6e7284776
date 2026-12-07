import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="VINANZA"
          navItems={[
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Capabilities",
              href: "#capabilities"
            },
            {
              name: "Standards",
              href: "#process"
            },
            {
              name: "Our Staff",
              href: "#crews"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          contact={{
            text: "Request Staffing",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="VINANZA STAFFING"
          links={[
            {
              text: "Instagram",
              href: "https://www.instagram.com/vinanzaeventstaffing/"
            },
            {
              text: "About Us",
              href: "#about"
            },
            {
              text: "Reserve Personnel",
              href: "#contact"
            }
          ]}
          tagline="Professional event staffing for caterers and event planners across New York City and Long Island."
          copyright="© 2026 Vinanza LLC. All rights reserved."
        />
      </footer>
    </div>
  );
}
