import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import FeaturesVerticalWordmark from "@/components/sections/features/FeaturesVerticalWordmark";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/ring-diamond/model.84fab1a6de5f.glb"
        scale={0.45}
        fixed={{
          x: 0.5,
          y: 0.5,
          scale: 0.45,
          sm: { x: 0.5, y: 0.82, scale: 0.32 },
          scroll: { x: 0.33, rotate: 720, tilt: 20, scale: 0.1 }
        }}
        autoRotate={6}
        float={1.2}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="AU 999"
          modelPose={{}}
          colorLabel="Material"
          items={[
            {
              name: "999 Feingold"
            }
          ]}
          modelLabel="Karat"
          model="24K"
          introDelay={2.6}
          media="image"
          productImageAlt="Altgold: Ketten, kaputte Ringe, Ohrringe und ein Medaillon auf türkisem Stein"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/45e9d74a-3273-4928-a83b-2c854e35e9b7.webp"
        />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="Artuk"
          lines={[
            "Echtgold",
            "Münzen",
            "Barren",
            "Zahngold"
          ]}
          items={[
            {
              title: "Altgold & Schmuck",
              description: "Wir kaufen alle Goldarten wie Schmuck, Altgold und Zahngold nach aktuellem Tageskurs transparent vor Ihren Augen an mit sofortiger Barauszahlung."
            },
            {
              title: "Münzen & Barren",
              description: "Ankauf von Anlagegold, Münzen und Barren direkt am Marienplatz 15 in Wasserburg am Inn. Faire Bewertung und schnelle Auszahlung."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/9bb40e49-889d-41c1-b74c-5aa69c768d68.webp"
          productImageAlt="Goldschmuck, Goldmünzen und ein kleiner Goldbarren neben Feinwaage und Prüfstein"
        />
      </div>

      <div id="finishes" data-webild-section="FeaturesVerticalWordmark" data-webild-section-id="FeaturesVerticalWordmark-1" data-section="finishes">
        <FeaturesVerticalWordmark
          title="GOLD"
          items={[
            {
              title: "Goldschmuck",
              description: "Wir kaufen alten oder beschädigten Schmuck zu fairen Preisen an. Feingehalt und Gewicht prüfen wir direkt vor Ihren Augen am Marienplatz."
            },
            {
              title: "Zahngold",
              description: "Auch Zahngold, Legierungen und Inlays bewerten wir mit präzisen Prüfmethoden tagesaktuell und machen Ihnen sofort ein bares Angebot."
            },
            {
              title: "Münzen & Barren",
              description: "Anlagemünzen und Barren aller Feingehälter schätzen wir transparent nach aktuellen Kursen mit sofortiger Barauszahlung in Wasserburg."
            }
          ]}
          model={{
            ry: 360
          }}
          media="image"
          productImageAlt="A wide shot of gold items, tools, and a scale."
          productImageSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/52cc492a-fc64-461c-b918-fa6a8653e089.webp"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="Ankauf"
          title="Ablauf"
          items={[
            {
              title: "Begutachtung",
              type: "Schritt 1",
              value: "Prüfung"
            },
            {
              title: "Gewichtung",
              type: "Schritt 2",
              value: "Präzision"
            },
            {
              title: "Feingehalt",
              type: "Schritt 3",
              value: "Analyse"
            },
            {
              title: "Bewertung",
              type: "Schritt 4",
              value: "Tageskurs"
            },
            {
              title: "Angebot",
              type: "Schritt 5",
              value: "Sofort"
            },
            {
              title: "Auszahlung",
              type: "Schritt 6",
              value: "Bargeld"
            },
            {
              title: "Sicherheit",
              type: "Schritt 7",
              value: "Diskret"
            },
            {
              title: "Beratung",
              type: "Schritt 8",
              value: "Persönlich"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/55137206-1675-4c40-b495-463fa2768929.webp"
          productImageAlt="Siegelring, Armreif, Creolen und Kette mit Filigran-Anhänger aus Gold auf Marmor"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "Sehr faire Bewertung meines Goldschmucks und sofortige Barauszahlung vor Ort.",
              name: "Moritz Weber"
            },
            {
              quote: "Transparente Prüfung meiner Münzen am Marienplatz. Äußerst seriös und freundlich.",
              name: "Lena Fischer"
            },
            {
              quote: "Der Altgoldankauf verlief schnell und vollkommen transparent. Sehr zu empfehlen!",
              name: "Jonas Koch"
            },
            {
              quote: "Kompetente Beratung bei Barren und Erbstücken. Fairer Preis und direktes Bargeld.",
              name: "Laura Hoffmann"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="Häufige Fragen"
          items={[
            {
              question: "Brauche ich einen Termin?",
              answer: "Wir freuen uns auf Ihren Besuch. Rufen Sie gerne an, um Wartezeiten zu vermeiden."
            },
            {
              question: "Wie wird bezahlt?",
              answer: "Sie erhalten Ihr Geld sofort – wahlweise in bar oder bequem per Überweisung."
            },
            {
              question: "Ist die Bewertung verbindlich?",
              answer: "Nein, unser Angebot ist stets unverbindlich. Sie entscheiden in Ruhe."
            },
            {
              question: "Welche Edelmetalle kaufen Sie an?",
              answer: "Wir kaufen Goldschmuck, Altgold, Zahngold, Münzen, Silber sowie Barren in jedem Zustand an."
            },
            {
              question: "Wie wird der Wert ermittelt?",
              answer: "Die Wertermittlung erfolgt präzise nach Feingehalt, Gewicht und tagesaktuellem Börsenkurs direkt vor Ihren Augen."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Kontakt"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Adresse",
              value: "Marienplatz 15, 83512 Wasserburg"
            },
            {
              label: "E-Mail",
              value: "kontakt@artuk.gold",
              href: "mailto:kontakt@artuk.gold"
            },
            {
              label: "Telefon",
              value: "+491625447291",
              href: "tel:+491625447291"
            },
            {
              label: "Öffnungszeit",
              value: "Mo, Sa 9:30-14:00, Di-Fr 9:30-17:00"
            }
          ]}
          nameLabel="Name"
          emailLabel="E-Mail"
          messageLabel="Nachricht"
          submitText="Nachricht senden"
          successText="Vielen Dank. Wir melden uns umgehend bei Ihnen."
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
        />
      </div>
    </>
  );
}
