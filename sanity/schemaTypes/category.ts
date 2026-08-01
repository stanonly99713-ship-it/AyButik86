import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Категория",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Название",
      type: "string",
      description: "Название категории, например: Сервировка стола.",
      validation: (Rule) => Rule.required().error("Введите название категории"),
    }),
    defineField({
      name: "slug",
      title: "URL-адрес",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description: "Заполняется автоматически, менять не обязательно.",
      validation: (Rule) =>
        Rule.required().error("Сгенерируйте URL-адрес из названия (кнопка «Generate»)"),
    }),
    defineField({
      name: "image",
      title: "Обложка",
      type: "image",
      options: { hotspot: true },
      description:
        "Фото, которое будет представлять категорию на главной странице и в каталоге.",
      validation: (Rule) => Rule.required().error("Добавьте обложку категории"),
    }),
    defineField({
      name: "description",
      title: "Описание",
      type: "text",
      rows: 3,
      description: "Короткий текст под заголовком на странице категории (необязательно).",
    }),
    defineField({
      name: "parentCategory",
      title: "Родительская категория",
      type: "reference",
      to: [{ type: "category" }],
      options: {
        filter: ({ document }) => ({
          filter: "_id != $id",
          params: { id: (document as { _id: string })._id },
        }),
      },
      description:
        "Заполните, только если это подкатегория (например, «Тарелки» внутри «Сервировки»). Для категории верхнего уровня оставьте пустым.",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
      parent: "parentCategory.title",
    },
    prepare({ title, media, parent }) {
      return {
        title: title || "Без названия",
        subtitle: parent ? `Подкатегория: ${parent}` : undefined,
        media,
      };
    },
  },
});
