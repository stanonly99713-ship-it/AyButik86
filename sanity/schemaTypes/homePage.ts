import { defineArrayMember, defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Главная страница",
  type: "document",
  fieldsets: [
    { name: "hero", title: "Главный баннер", options: { collapsible: false } },
    {
      name: "categories",
      title: "Категории на главной",
      options: { collapsible: false },
    },
    {
      name: "featured",
      title: "Рекомендуемые товары",
      options: { collapsible: false },
    },
    {
      name: "brand",
      title: "О бренде",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: "heroImage",
      title: "Фон баннера",
      type: "image",
      fieldset: "hero",
      options: { hotspot: true },
      description: "Крупное фото на весь экран — первое, что увидит посетитель сайта.",
      validation: (Rule) => Rule.required().error("Добавьте фоновое фото баннера"),
    }),
    defineField({
      name: "heroTitle",
      title: "Заголовок",
      type: "string",
      fieldset: "hero",
      description:
        "Главная фраза на баннере, например: Посуда, достойная вашего стола.",
      validation: (Rule) => Rule.required().error("Введите заголовок баннера"),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Подзаголовок",
      type: "text",
      rows: 2,
      fieldset: "hero",
      description: "Короткая поясняющая фраза под заголовком.",
    }),
    defineField({
      name: "heroButtonText",
      title: "Текст кнопки",
      type: "string",
      fieldset: "hero",
      initialValue: "Смотреть каталог",
      description: "Текст на кнопке под баннером.",
    }),
    defineField({
      name: "heroButtonLink",
      title: "Куда ведёт кнопка",
      type: "reference",
      to: [{ type: "category" }],
      fieldset: "hero",
      description:
        "Выберите категорию, если кнопка должна вести в конкретный раздел. Если оставить пустым — кнопка ведёт в общий каталог.",
    }),
    defineField({
      name: "categoryBlocks",
      title: "Показываемые категории",
      type: "array",
      fieldset: "categories",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      description:
        "Выберите категории для показа на главной странице и перетащите карточки в нужном порядке.",
      validation: (Rule) =>
        Rule.unique().error("Каждую категорию можно добавить в блок только один раз"),
    }),
    defineField({
      name: "featuredProducts",
      title: "Рекомендуемые товары",
      type: "array",
      fieldset: "featured",
      of: [defineArrayMember({ type: "reference", to: [{ type: "product" }] })],
      description:
        "Товары для блока «Рекомендуем» на главной странице. Перетащите карточки, чтобы изменить порядок показа.",
      validation: (Rule) =>
        Rule.unique().error("Каждый товар можно добавить в блок только один раз"),
    }),
    defineField({
      name: "brandStatementTitle",
      title: "Заголовок блока о бренде",
      type: "string",
      fieldset: "brand",
      description: "Заголовок короткого блока о философии магазина на главной.",
    }),
    defineField({
      name: "brandStatementText",
      title: "Текст блока о бренде",
      type: "text",
      rows: 4,
      fieldset: "brand",
      description: "Текст блока — 2–4 предложения о вашем магазине.",
    }),
    defineField({
      name: "brandStatementImage",
      title: "Фото для блока о бренде",
      type: "image",
      fieldset: "brand",
      options: { hotspot: true },
      description: "Фото для этого блока.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Главная страница" };
    },
  },
});
