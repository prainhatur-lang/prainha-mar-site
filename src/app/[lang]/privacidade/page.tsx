import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

const COPY = {
  pt: {
    kicker: "Privacidade",
    title: "Política de Privacidade",
    subtitle:
      "Como o Prainha Bar trata seus dados pessoais, em conformidade com a LGPD (Lei nº 13.709/2018).",
    updated: "Última atualização: junho de 2026.",
    sections: [
      {
        h: "1. Quem somos",
        p: [
          "O Prainha Bar é operado pela Prainha Turismo LTDA (CNPJ 33.159.574/0001-66), à beira do rio Vaza Barris, em Matapoã, Aracaju/SE. Esta política explica quais dados coletamos, como usamos e quais são os seus direitos.",
        ],
      },
      {
        h: "2. Dados que coletamos",
        p: [
          "Reservas: nome, telefone (WhatsApp), data, horário, número de pessoas e as preferências que você nos informa.",
          "Atendimento: o conteúdo que você nos envia por WhatsApp, telefone ou e-mail.",
          "Navegação: informações técnicas do site (como páginas visitadas), por meio de cookies essenciais.",
        ],
      },
      {
        h: "3. Como usamos seus dados",
        p: [
          "Gerenciar sua reserva e organizar sua mesa.",
          "Enviar, pelo WhatsApp, a confirmação da reserva e um lembrete na véspera pedindo que você confirme ou cancele a presença.",
          "Responder ao seu contato e aprimorar nosso atendimento.",
        ],
      },
      {
        h: "4. WhatsApp e Meta",
        p: [
          "Usamos a API oficial do WhatsApp Business (Meta Platforms) para enviar confirmações e lembretes da sua reserva. As mensagens trafegam pela infraestrutura da Meta e estão sujeitas também à política de privacidade da Meta.",
          "Enviamos apenas mensagens relacionadas à sua reserva. Você pode cancelar a reserva a qualquer momento tocando no botão da própria mensagem.",
        ],
      },
      {
        h: "5. Compartilhamento",
        p: [
          "Não vendemos seus dados. Compartilhamos apenas com os prestadores necessários para operar o serviço — por exemplo, a Meta/WhatsApp para envio das mensagens e os provedores de hospedagem do site e do sistema —, que tratam os dados seguindo nossas instruções.",
        ],
      },
      {
        h: "6. Retenção",
        p: [
          "Mantemos seus dados pelo tempo necessário ao atendimento da reserva e ao cumprimento de obrigações legais. Depois disso, são eliminados ou anonimizados.",
        ],
      },
      {
        h: "7. Seus direitos",
        p: [
          "A qualquer momento você pode solicitar acesso, correção, exclusão ou portabilidade dos seus dados, bem como revogar o consentimento, pelos nossos canais de contato abaixo.",
        ],
      },
      {
        h: "8. Cookies",
        p: [
          "Usamos apenas cookies essenciais ao funcionamento do site. Não utilizamos cookies de publicidade.",
        ],
      },
      {
        h: "9. Contato",
        p: [
          `Dúvidas ou solicitações sobre seus dados: e-mail ${site.email} · WhatsApp ${site.phoneDisplay ?? "(79) 99600-7289"}.`,
        ],
      },
      {
        h: "10. Atualizações",
        p: [
          "Esta política pode ser atualizada. A versão vigente estará sempre nesta página.",
        ],
      },
    ],
  },
  en: {
    kicker: "Privacy",
    title: "Privacy Policy",
    subtitle:
      "How Prainha Bar handles your personal data, in line with Brazil's data-protection law (LGPD, Law No. 13.709/2018).",
    updated: "Last updated: June 2026.",
    sections: [
      {
        h: "1. Who we are",
        p: [
          "Prainha Bar is operated by Prainha Turismo LTDA (tax ID 33.159.574/0001-66), on the banks of the Vaza Barris river in Matapoã, Aracaju/SE, Brazil. This policy explains what data we collect, how we use it and what your rights are.",
        ],
      },
      {
        h: "2. Data we collect",
        p: [
          "Reservations: name, phone (WhatsApp), date, time, party size and any preferences you share.",
          "Support: the content you send us via WhatsApp, phone or e-mail.",
          "Browsing: technical site information (such as pages visited), through essential cookies.",
        ],
      },
      {
        h: "3. How we use your data",
        p: [
          "To manage your reservation and arrange your table.",
          "To send, via WhatsApp, your reservation confirmation and a reminder the day before asking you to confirm or cancel.",
          "To reply to your message and improve our service.",
        ],
      },
      {
        h: "4. WhatsApp and Meta",
        p: [
          "We use the official WhatsApp Business API (Meta Platforms) to send your reservation confirmations and reminders. Messages travel through Meta's infrastructure and are also subject to Meta's privacy policy.",
          "We only send messages related to your reservation. You can cancel at any time by tapping the button in the message itself.",
        ],
      },
      {
        h: "5. Sharing",
        p: [
          "We do not sell your data. We share it only with the providers needed to run the service — for example, Meta/WhatsApp to deliver the messages and the hosting providers for the website and system — which process the data following our instructions.",
        ],
      },
      {
        h: "6. Retention",
        p: [
          "We keep your data for as long as needed to handle your reservation and meet legal obligations. After that, it is deleted or anonymized.",
        ],
      },
      {
        h: "7. Your rights",
        p: [
          "At any time you may request access, correction, deletion or portability of your data, and withdraw consent, through our contact channels below.",
        ],
      },
      {
        h: "8. Cookies",
        p: [
          "We use only cookies essential to the website's operation. We do not use advertising cookies.",
        ],
      },
      {
        h: "9. Contact",
        p: [
          `Questions or requests about your data: e-mail ${site.email} · WhatsApp ${site.phoneDisplay ?? "+55 (79) 99600-7289"}.`,
        ],
      },
      {
        h: "10. Updates",
        p: [
          "This policy may be updated. The current version will always be available on this page.",
        ],
      },
    ],
  },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/privacidade">): Promise<Metadata> {
  const { lang } = await params;
  const c = COPY[(lang as Locale) === "en" ? "en" : "pt"];
  return { title: c.title, description: c.subtitle };
}

export default async function PrivacidadePage({ params }: PageProps<"/[lang]/privacidade">) {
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
