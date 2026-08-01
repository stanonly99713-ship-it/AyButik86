import { ChatIcon, EyeIcon, GlobeIcon, ShieldIcon } from "@/components/icons";
import { GOLD_BUTTON_CLASS } from "@/lib/styles";

const FEATURES = [
  {
    title: "Гарантия качества",
    description: "Каждый предмет посуды проверяется перед отправкой покупателю.",
    icon: ShieldIcon,
  },
  {
    title: "Оригинал из Европы",
    description: "Прямые поставки от европейских мастерских, без посредников.",
    icon: GlobeIcon,
  },
  {
    title: "Можно увидеть вживую",
    description: "Приезжайте в магазин, чтобы увидеть и оценить посуду перед покупкой.",
    icon: EyeIcon,
  },
  {
    title: "Личная консультация",
    description: "Поможем выбрать набор и ответим на вопросы в WhatsApp.",
    icon: ChatIcon,
  },
];

export function TrustSection({ whatsappHref }: { whatsappHref: string }) {
  return (
    <section className="border-t border-white/5 px-4 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mb-8 font-display text-2xl text-cream sm:mb-12 sm:text-3xl">
          Почему выбирают АйБутик
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="flex flex-col gap-3">
              <feature.icon className="h-6 w-6 text-gold" />
              <h3 className="text-base font-medium text-cream">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-cream/60">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 sm:mt-14">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={GOLD_BUTTON_CLASS}
          >
            Написать в WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
