import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Настройки сайта",
  type: "document",
  fieldsets: [
    { name: "brand", title: "Бренд", options: { collapsible: false } },
    { name: "contacts", title: "Контакты", options: { collapsible: false } },
    {
      name: "social",
      title: "Социальные сети",
      options: { collapsible: true, collapsed: true },
    },
    {
      name: "seo",
      title: "SEO по умолчанию",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    // Бренд
    defineField({
      name: "shopName",
      title: "Название магазина",
      type: "string",
      fieldset: "brand",
      description:
        "Название, которое используется в шапке сайта и в заголовках страниц.",
      validation: (Rule) => Rule.required().error("Введите название магазина"),
    }),
    defineField({
      name: "logo",
      title: "Логотип",
      type: "image",
      fieldset: "brand",
      description: "Логотип для шапки сайта. Рекомендуется загружать на прозрачном фоне.",
      validation: (Rule) => Rule.required().error("Загрузите логотип магазина"),
    }),
    defineField({
      name: "favicon",
      title: "Иконка сайта",
      type: "image",
      fieldset: "brand",
      description: "Маленькая иконка, которая отображается на вкладке браузера.",
    }),

    // Контакты
    defineField({
      name: "phone",
      title: "Телефон",
      type: "string",
      fieldset: "contacts",
      description:
        "Телефон для связи с покупателями — отображается в шапке, футере и на странице контактов.",
      validation: (Rule) => Rule.required().error("Укажите телефон магазина"),
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      type: "string",
      fieldset: "contacts",
      description:
        "Номер WhatsApp для кнопок «Заказать» и «Написать в WhatsApp». Заполните, только если он отличается от основного телефона — иначе сайт будет использовать основной телефон.",
    }),
    defineField({
      name: "contactEmail",
      title: "Email",
      type: "email",
      fieldset: "contacts",
      description: "Email для связи с покупателями.",
    }),
    defineField({
      name: "instagram",
      title: "Instagram",
      type: "url",
      fieldset: "contacts",
      description: "Ссылка на профиль магазина в Instagram (необязательно).",
      validation: (Rule) =>
        Rule.uri({ scheme: ["http", "https"] }).error(
          "Ссылка должна начинаться с http:// или https://"
        ),
    }),
    defineField({
      name: "address",
      title: "Адрес магазина",
      type: "string",
      fieldset: "contacts",
      description: "Полный адрес — отображается на странице контактов и рядом с картой.",
      validation: (Rule) => Rule.required().error("Укажите адрес магазина"),
    }),
    defineField({
      name: "mapLink",
      title: "Ссылка на карту",
      type: "url",
      fieldset: "contacts",
      description: "Ссылка на ваш магазин в Яндекс.Картах или Google Maps.",
      validation: (Rule) =>
        Rule.uri({ scheme: ["http", "https"] }).error(
          "Ссылка должна начинаться с http:// или https://"
        ),
    }),

    defineField({
      name: "workingHours",
      title: "График работы",
      type: "string",
      fieldset: "contacts",
      description:
        "Например: Пн–Пт: 10:00–20:00, Сб–Вс: 11:00–18:00.",
      validation: (Rule) =>
        Rule.required().error("Укажите график работы магазина"),
    }),

    // Социальные сети
    defineField({
      name: "socialLinks",
      title: "Соцсети",
      type: "array",
      fieldset: "social",
      of: [
        defineArrayMember({
          type: "object",
          name: "socialLink",
          title: "Ссылка на соцсеть",
          fields: [
            defineField({
              name: "platform",
              title: "Платформа",
              type: "string",
              options: {
                list: [
                  { title: "Instagram", value: "instagram" },
                  { title: "VK", value: "vk" },
                  { title: "Telegram", value: "telegram" },
                  { title: "WhatsApp", value: "whatsapp" },
                ],
              },
              validation: (Rule) => Rule.required().error("Выберите платформу"),
            }),
            defineField({
              name: "url",
              title: "Ссылка",
              type: "url",
              validation: (Rule) =>
                Rule.required()
                  .uri({ scheme: ["http", "https"] })
                  .error(
                    "Введите корректную ссылку, начинающуюся с http:// или https://"
                  ),
            }),
          ],
          preview: {
            select: { title: "platform", subtitle: "url" },
          },
        }),
      ],
      description: "Добавьте ссылки на соцсети — они появятся в футере сайта.",
      validation: (Rule) =>
        Rule.custom((links) => {
          if (!Array.isArray(links)) return true;
          const platforms = links
            .map((link) =>
              typeof link === "object" && link !== null && "platform" in link
                ? (link as { platform?: string }).platform
                : undefined
            )
            .filter(Boolean);
          return new Set(platforms).size !== platforms.length
            ? "Каждую платформу можно добавить только один раз"
            : true;
        }),
    }),

    // SEO по умолчанию
    defineField({
      name: "defaultSeoTitle",
      title: "Заголовок сайта по умолчанию",
      type: "string",
      fieldset: "seo",
      description:
        "Заголовок сайта для поисковых систем, если у конкретной страницы он не задан отдельно.",
    }),
    defineField({
      name: "defaultSeoDescription",
      title: "Описание сайта по умолчанию",
      type: "text",
      rows: 3,
      fieldset: "seo",
      description: "Описание сайта для поисковых систем и соцсетей по умолчанию.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Настройки сайта" };
    },
  },
});
