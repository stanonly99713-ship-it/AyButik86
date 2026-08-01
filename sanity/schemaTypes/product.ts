import { defineArrayMember, defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Товар",
  type: "document",
  groups: [
    { name: "main", title: "Основное", default: true },
    { name: "description", title: "Описание" },
    { name: "specs", title: "Характеристики" },
    { name: "related", title: "Похожие товары" },
    { name: "seo", title: "SEO" },
    { name: "service", title: "Служебное" },
  ],
  fields: [
    // Основное
    defineField({
      name: "title",
      title: "Название",
      type: "string",
      group: "main",
      description:
        "Название товара, которое увидят покупатели. Например: Тарелка обеденная Ivory.",
      validation: (Rule) => Rule.required().error("Введите название товара"),
    }),
    defineField({
      name: "slug",
      title: "URL-адрес",
      type: "slug",
      group: "main",
      options: { source: "title", maxLength: 96 },
      description:
        "Заполняется автоматически из названия. Обычно менять не нужно — трогайте, только если хотите изменить адрес страницы товара.",
      validation: (Rule) =>
        Rule.required().error("Сгенерируйте URL-адрес из названия (кнопка «Generate»)"),
    }),
    defineField({
      name: "category",
      title: "Категория",
      type: "reference",
      group: "main",
      to: [{ type: "category" }],
      description: "Выберите категорию, к которой относится товар.",
      validation: (Rule) => Rule.required().error("Выберите категорию товара"),
    }),
    defineField({
      name: "images",
      title: "Фотографии",
      type: "array",
      group: "main",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
        }),
      ],
      description:
        "Загрузите фотографии товара и перетащите в нужном порядке — первая фотография станет главной в каталоге.",
      validation: (Rule) =>
        Rule.required().min(1).error("Добавьте хотя бы одну фотографию товара"),
    }),
    defineField({
      name: "price",
      title: "Цена",
      type: "number",
      group: "main",
      description: "Цена в рублях, например: 2500.",
      validation: (Rule) =>
        Rule.required()
          .positive()
          .error("Укажите цену товара — она должна быть больше нуля"),
    }),
    defineField({
      name: "salePrice",
      title: "Цена со скидкой",
      type: "number",
      group: "main",
      description:
        "Заполните только если на товар действует скидка. Если скидки нет — оставьте поле пустым.",
      validation: (Rule) =>
        Rule.min(0)
          .error("Цена со скидкой не может быть отрицательной")
          .custom((salePrice, context) => {
            if (salePrice === undefined) return true;
            const price = (context.document as { price?: number } | undefined)
              ?.price;
            if (typeof price !== "number") return true;
            return salePrice < price
              ? true
              : "Цена со скидкой должна быть меньше обычной цены";
          }),
    }),
    defineField({
      name: "label",
      title: "Отметка на товаре",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "Нет", value: "none" },
          { title: "Новинка", value: "new" },
          { title: "Хит продаж", value: "bestseller" },
          { title: "Ограниченная серия", value: "limited" },
        ],
      },
      initialValue: "none",
      description: "Небольшая цветная плашка, которая появится на карточке товара.",
    }),
    defineField({
      name: "availability",
      title: "Наличие",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "В наличии", value: "in_stock" },
          { title: "Под заказ", value: "on_order" },
          { title: "Нет в наличии", value: "out_of_stock" },
        ],
      },
      initialValue: "in_stock",
      description: "Статус, который увидит покупатель на карточке товара.",
      validation: (Rule) => Rule.required().error("Укажите статус наличия товара"),
    }),
    defineField({
      name: "isPublished",
      title: "Показывать на сайте",
      type: "boolean",
      group: "main",
      initialValue: true,
      description:
        "Включено — товар виден в каталоге и на сайте. Выключите, чтобы временно скрыть товар, не удаляя его.",
      validation: (Rule) =>
        Rule.required().error("Укажите, показывать ли товар на сайте"),
    }),
    defineField({
      name: "brand",
      title: "Бренд",
      type: "string",
      group: "main",
      description: "Название производителя, например: Villeroy & Boch.",
    }),

    // Описание
    defineField({
      name: "shortDescription",
      title: "Короткое описание",
      type: "text",
      rows: 3,
      group: "description",
      description:
        "1–2 предложения, которые покажутся под названием товара в каталоге. Рекомендуемая длина — до 160 символов.",
      validation: (Rule) =>
        Rule.max(160).warning("Короткое описание лучше уместить в 160 символов"),
    }),
    defineField({
      name: "description",
      title: "Полное описание",
      type: "array",
      group: "description",
      of: [defineArrayMember({ type: "block" })],
      description:
        "Подробный рассказ о товаре: материал, история, для чего подходит.",
      validation: (Rule) => Rule.required().min(1).error("Добавьте описание товара"),
    }),

    // Характеристики
    defineField({
      name: "material",
      title: "Материал",
      type: "string",
      group: "specs",
      description: "Например: фарфор, керамика, стекло, нержавеющая сталь, дерево.",
    }),
    defineField({
      name: "color",
      title: "Цвет",
      type: "string",
      group: "specs",
      description: "Например: белый, слоновая кость, чёрный матовый.",
    }),
    defineField({
      name: "dimensions",
      title: "Размеры",
      type: "object",
      group: "specs",
      options: { collapsible: true, collapsed: false },
      description: "Заполните только те размеры, которые применимы к товару.",
      fields: [
        defineField({
          name: "diameterCm",
          title: "Диаметр, см",
          type: "number",
          validation: (Rule) =>
            Rule.min(0).error("Диаметр не может быть отрицательным"),
        }),
        defineField({
          name: "heightCm",
          title: "Высота, см",
          type: "number",
          validation: (Rule) =>
            Rule.min(0).error("Высота не может быть отрицательной"),
        }),
        defineField({
          name: "volumeMl",
          title: "Объём, мл",
          type: "number",
          validation: (Rule) =>
            Rule.min(0).error("Объём не может быть отрицательным"),
        }),
      ],
    }),
    defineField({
      name: "setQuantity",
      title: "Количество предметов в наборе",
      type: "number",
      group: "specs",
      description:
        "Если товар продаётся набором — укажите, сколько предметов входит. Для единичного товара оставьте пустым.",
      validation: (Rule) =>
        Rule.min(1)
          .integer()
          .error("Количество предметов должно быть целым числом больше нуля"),
    }),
    defineField({
      name: "dishwasherSafe",
      title: "Можно мыть в посудомоечной машине",
      type: "boolean",
      group: "specs",
      initialValue: false,
      description: "Включите, если производитель разрешает мытьё в посудомоечной машине.",
    }),
    defineField({
      name: "microwaveSafe",
      title: "Можно использовать в микроволновой печи",
      type: "boolean",
      group: "specs",
      initialValue: false,
      description: "Включите, если товар можно использовать в микроволновой печи.",
    }),
    defineField({
      name: "countryOfOrigin",
      title: "Страна производства",
      type: "string",
      group: "specs",
      description: "Например: Россия, Италия, Португалия.",
    }),

    // Похожие товары
    defineField({
      name: "relatedProducts",
      title: "Похожие товары",
      type: "array",
      group: "related",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "product" }],
          options: {
            filter: ({ document }) => ({
              filter: "_id != $id",
              params: { id: (document as { _id: string })._id },
            }),
          },
        }),
      ],
      description:
        "Товары, которые покажутся в блоке «Вам может понравиться». Если оставить пустым, сайт подберёт похожие товары автоматически по категории.",
      validation: (Rule) =>
        Rule.max(6)
          .error("Можно выбрать не более 6 похожих товаров")
          .unique()
          .error("Каждый товар можно добавить в список только один раз"),
    }),

    // SEO
    defineField({
      name: "seoTitle",
      title: "Заголовок для поисковых систем",
      type: "string",
      group: "seo",
      description:
        "Заголовок для Google и Яндекс. Если не заполнить — используется название товара.",
    }),
    defineField({
      name: "seoDescription",
      title: "Описание для поисковых систем",
      type: "text",
      rows: 3,
      group: "seo",
      description:
        "Краткое описание для поисковой выдачи и соцсетей. Если не заполнить — используется короткое описание товара.",
    }),

    // Служебное
    defineField({
      name: "sku",
      title: "Артикул",
      type: "string",
      group: "service",
      description: "Внутренний номер товара для учёта. Покупателям не показывается.",
    }),
    defineField({
      name: "costPrice",
      title: "Себестоимость",
      type: "number",
      group: "service",
      description:
        "Закупочная цена товара — видна только администратору, покупателям и остальным сотрудникам не показывается.",
      hidden: ({ currentUser }) =>
        !currentUser?.roles?.some((role) => role.name === "administrator"),
      validation: (Rule) =>
        Rule.min(0).error("Себестоимость не может быть отрицательной"),
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "images.0",
      price: "price",
      salePrice: "salePrice",
      category: "category.title",
      published: "isPublished",
    },
    prepare({ title, media, price, salePrice, category, published }) {
      const priceLabel =
        typeof salePrice === "number"
          ? `${salePrice} ₽ (было ${price} ₽)`
          : typeof price === "number"
            ? `${price} ₽`
            : "цена не указана";

      return {
        title: title || "Без названия",
        subtitle: [category, priceLabel, published === false ? "скрыт с сайта" : null]
          .filter(Boolean)
          .join(" · "),
        media,
      };
    },
  },
});
