import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

const COPY = {
  pt: {
    kicker: "Termos",
    title: "Termos de Uso",
    subtitle:
      "As regras para o uso deste site e dos nossos serviços de reserva e cardápio online.",
    updated: "Última atualização: junho de 2026.",
    sections: [
      {
        h: "1. Quem somos e aceitação",
        p: [
          "Este site é mantido pela Prainha Turismo LTDA (CNPJ 33.159.574/0001-66), responsável pelo Prainha Bar, à beira do rio Vaza Barris, em Matapoã, Aracaju/SE.",
          "Ao navegar ou utilizar nossos serviços, você concorda com estes Termos de Uso e com a nossa Política de Privacidade.",
        ],
      },
      {
        h: "2. O que oferecemos aqui",
        p: [
          "Este site é informativo: apresenta o restaurante, o cardápio e a AquaArena, e permite solicitar reservas e acessar o nosso cardápio online.",
          "A disponibilidade de pratos, horários e atrações pode variar. Confirme sempre as informações importantes pelos nossos canais de contato.",
        ],
      },
      {
        h: "3. Reservas",
        p: [
          "As reservas solicitadas pelo site são pedidos de reserva e só ficam confirmadas após a nossa confirmação por WhatsApp.",
          "Na véspera, enviamos um lembrete pedindo que você confirme ou cancele a presença. Reservas não confirmadas, ou com atraso significativo, podem ser liberadas para outros clientes.",
          "Pedimos pontualidade e aviso prévio em caso de cancelamento, por respeito a quem está na fila de espera.",
        ],
      },
      {
        h: "4. Cardápio, preços e pedidos",
        p: [
          "Os pratos e bebidas exibidos neste site são uma seleção e estão sujeitos a alteração. Os itens e os preços vigentes estão sempre no nosso cardápio online e no estabelecimento.",
          "Eventuais pedidos e pagamentos feitos pelo cardápio online são processados pela plataforma parceira e pelos seus meios de pagamento, sujeitos aos termos dessas plataformas.",
        ],
      },
      {
        h: "5. AquaArena",
        p: [
          "A AquaArena possui regras próprias de acesso, idade, segurança e uso, informadas no local e na página da atração. O uso é por sua conta e risco, sempre observadas as orientações da nossa equipe.",
        ],
      },
      {
        h: "6. Uso do site",
        p: [
          "Você se compromete a usar o site de forma lícita, sem tentar prejudicar o seu funcionamento, acessar áreas restritas ou utilizar os conteúdos de forma indevida.",
        ],
      },
      {
        h: "7. Propriedade intelectual",
        p: [
          "A marca Prainha, o logotipo, os textos, as fotos e os demais conteúdos deste site são protegidos e não podem ser copiados ou reutilizados sem autorização prévia.",
        ],
      },
      {
        h: "8. Links e serviços de terceiros",
        p: [
          "O site possui links e integrações com serviços de terceiros — como WhatsApp/Meta, Google Maps e a plataforma de cardápio online —, que têm termos e políticas próprias. Não respondemos pelo conteúdo nem pelas práticas desses terceiros.",
        ],
      },
      {
        h: "9. Limitação de responsabilidade",
        p: [
          "Empenhamo-nos para manter as informações corretas e o site no ar, mas não garantimos disponibilidade ininterrupta nem ausência de erros. Não nos responsabilizamos por danos decorrentes do uso ou da indisponibilidade do site, salvo nas hipóteses previstas em lei.",
        ],
      },
      {
        h: "10. Alterações destes Termos",
        p: [
          "Podemos atualizar estes Termos a qualquer momento. A versão vigente estará sempre nesta página, valendo a partir de sua publicação.",
        ],
      },
      {
        h: "11. Lei aplicável e foro",
        p: [
          "Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da Comarca de Aracaju/SE para dirimir eventuais controvérsias, com renúncia a qualquer outro, por mais privilegiado que seja.",
        ],
      },
      {
        h: "12. Contato",
        p: [
          `Dúvidas sobre estes Termos: e-mail ${site.email} · WhatsApp ${site.phoneDisplay ?? "(79) 99600-7289"}.`,
        ],
      },
    ],
  },
  en: {
    kicker: "Terms",
    title: "Terms of Use",
    subtitle:
      "The rules for using this website and our reservation and online-menu services.",
    updated: "Last updated: June 2026.",
    sections: [
      {
        h: "1. Who we are and acceptance",
        p: [
          "This website is operated by Prainha Turismo LTDA (tax ID 33.159.574/0001-66), the company behind Prainha Bar, on the banks of the Vaza Barris river in Matapoã, Aracaju/SE, Brazil.",
          "By browsing or using our services, you agree to these Terms of Use and to our Privacy Policy.",
        ],
      },
      {
        h: "2. What we offer here",
        p: [
          "This is an informational website: it presents the restaurant, the menu and the AquaArena, and lets you request reservations and access our online menu.",
          "Availability of dishes, hours and attractions may vary. Always confirm important information through our contact channels.",
        ],
      },
      {
        h: "3. Reservations",
        p: [
          "Reservations requested through the website are reservation requests and are only confirmed after we confirm them via WhatsApp.",
          "The day before, we send a reminder asking you to confirm or cancel. Unconfirmed reservations, or those running significantly late, may be released to other guests.",
          "Please be punctual and give advance notice if you need to cancel, out of respect for those on the waiting list.",
        ],
      },
      {
        h: "4. Menu, prices and orders",
        p: [
          "The dishes and drinks shown on this website are a selection and are subject to change. The current items and prices are always on our online menu and at the venue.",
          "Any orders and payments made through the online menu are processed by the partner platform and its payment methods, subject to those platforms' terms.",
        ],
      },
      {
        h: "5. AquaArena",
        p: [
          "The AquaArena has its own rules for access, age, safety and use, posted on site and on the attraction's page. Use is at your own risk, always following our team's guidance.",
        ],
      },
      {
        h: "6. Use of the website",
        p: [
          "You agree to use the website lawfully, without attempting to disrupt its operation, access restricted areas or misuse its content.",
        ],
      },
      {
        h: "7. Intellectual property",
        p: [
          "The Prainha brand, the logo, the texts, the photos and all other content on this website are protected and may not be copied or reused without prior authorization.",
        ],
      },
      {
        h: "8. Third-party links and services",
        p: [
          "The website contains links to and integrations with third-party services — such as WhatsApp/Meta, Google Maps and the online-menu platform — which have their own terms and policies. We are not responsible for the content or practices of these third parties.",
        ],
      },
      {
        h: "9. Limitation of liability",
        p: [
          "We strive to keep the information accurate and the website available, but we do not guarantee uninterrupted availability or the absence of errors. We are not liable for damages arising from the use or unavailability of the website, except as required by law.",
        ],
      },
      {
        h: "10. Changes to these Terms",
        p: [
          "We may update these Terms at any time. The current version will always be available on this page and applies from the moment it is published.",
        ],
      },
      {
        h: "11. Governing law and jurisdiction",
        p: [
          "These Terms are governed by Brazilian law. The courts of the District of Aracaju/SE, Brazil, are elected to settle any disputes, waiving any other, however privileged.",
        ],
      },
      {
        h: "12. Contact",
        p: [
          `Questions about these Terms: e-mail ${site.email} · WhatsApp ${site.phoneDisplay ?? "+55 (79) 99600-7289"}.`,
        ],
      },
    ],
  },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/termos">): Promise<Metadata> {
  const { lang } = await params;
  const c = COPY[(lang as Locale) === "en" ? "en" : "pt"];
  return { title: c.title, description: c.subtitle };
}

export default async function TermosPage({ params }: PageProps<"/[lang]/termos">) {
  const { lang } = await params;
  const l = (lang as Locale) === "en" ? "en" : "pt";
  await getDictionary(l as Locale);
  const c = COPY[l];

  return (
    <>
      <PageHero kicker={c.kicker} title={c.title} subtitle={c.subtitle} tone="river" />

      <section className="bg-shell">
        <div className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <p className="text-sm text-muted">{c.updated}</p>
          </Reveal>

          <div className="mt-10 space-y-10">
            {c.sections.map((s) => (
              <Reveal key={s.h}>
                <div>
                  <h2 className="font-display text-2xl tracking-tight text-ink">{s.h}</h2>
                  <div className="mt-3 space-y-3">
                    {s.p.map((par, i) => (
                      <p key={i} className="text-pretty leading-relaxed text-cocoa">
                        {par}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
