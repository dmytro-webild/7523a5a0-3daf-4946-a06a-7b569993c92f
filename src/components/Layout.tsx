import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="Artuk Gold"
          button={{
            text: "Kontakt",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="ARTUK GOLD"
          media="image"
          fit
          columns={[
            {
              title: "Ankauf & Service",
              links: [
                {
                  text: "Gold & Schmuck",
                  href: "#finishes"
                },
                {
                  text: "Transparenter Ablauf",
                  href: "#parts"
                },
                {
                  text: "Häufige Fragen",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "Marienplatz 15, Wasserburg",
                  href: "#contact"
                },
                {
                  text: "+49 162 5447291",
                  href: "tel:+491625447291"
                },
                {
                  text: "kontakt@artuk.gold",
                  href: "mailto:kontakt@artuk.gold"
                }
              ]
            },
            {
              title: "Öffnungszeiten",
              links: [
                {
                  text: "Mo, Sa: 09:30–14:00 Uhr",
                  href: "#contact"
                },
                {
                  text: "Di–Fr: 09:30–17:00 Uhr",
                  href: "#contact"
                },
                {
                  text: "Über Artuk Gold",
                  href: "#editions"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 Artuk Gold",
              href: "#hero"
            },
            {
              text: "Impressum",
              href: "#"
            },
            {
              text: "Datenschutz",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
