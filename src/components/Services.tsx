import Image from "next/image";
import { useTranslations } from "next-intl";
import { MessageCircle, type LucideIcon } from "lucide-react";
import Section from "./Section";
import { servicesBlockA, servicesBlockB } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

type Item = { id: string; icon: LucideIcon; hasNote?: boolean };

const illustrations = {
  blockA: { src: "/services/codigo-notebook.png", frame: "aspect-[440/240]" },
  blockB: { src: "/services/placa-atx-v2.png", frame: "aspect-[440/250]" },
};

type BlockId = keyof typeof illustrations;

function ServiceRow({ item, block }: { item: Item; block: BlockId }) {
  const t = useTranslations(`services.${block}.items.${item.id}`);
  const Icon = item.icon;

  return (
    <div className="relative border-t border-line py-4 pl-8">
      <Icon className="absolute left-0 top-[21px] size-[18px] text-accent" aria-hidden />
      {/* Tope de medida: a anchos intermedios la línea pasaba los 75 caracteres */}
      <p className="max-w-[68ch] text-[15px] leading-relaxed text-muted">
        <span className="font-bold text-foreground">{t("title")}</span>
        {" · "}
        {t("desc")}
      </p>
      {item.hasNote && (
        <p className="mt-2 max-w-[68ch] font-mono text-xs leading-relaxed text-muted-2">
          › {t("note")}
        </p>
      )}
    </div>
  );
}

// Una "mesa" del taller: etiqueta, nombre, ilustración y sus servicios.
function World({ block, items }: { block: BlockId; items: Item[] }) {
  const t = useTranslations(`services.${block}`);
  const tWpp = useTranslations("whatsapp");
  const hardware = block === "blockB";
  const illustration = illustrations[block];

  return (
    <div className="flex flex-col p-6 sm:p-9">
      <p className="data-label text-accent">
        {t("label")} · {t("title")}
      </p>
      <h3 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
        {t("world")}
      </h3>
      <div className={`relative mx-auto my-6 w-full max-w-md sm:my-8 ${illustration.frame}`}>
        <Image
          src={illustration.src}
          alt=""
          fill
          sizes="(max-width: 538px) calc(100vw - 90px), 448px"
          className="object-contain"
        />
      </div>
      <div>
        {items.map((item) => (
          <ServiceRow key={item.id} item={item} block={block} />
        ))}
      </div>
      <div className="mt-auto pt-4">
        <a
          href={hardware ? whatsappLink(tWpp("hardware")) : "#contacto"}
          target={hardware ? "_blank" : undefined}
          rel={hardware ? "noopener noreferrer" : undefined}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-muted-2 px-4 py-2 text-sm font-bold text-foreground transition-colors hover:bg-surface-2"
        >
          {hardware && <MessageCircle className="size-4 text-accent" aria-hidden />}
          {t("cta")}
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  const t = useTranslations("services");

  return (
    <Section id="servicios" title={t("heading")} subtitle={t("subtitle")}>
      <div className="grid divide-y divide-line border border-line lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        <World block="blockA" items={servicesBlockA} />
        <World block="blockB" items={servicesBlockB} />
      </div>
    </Section>
  );
}
