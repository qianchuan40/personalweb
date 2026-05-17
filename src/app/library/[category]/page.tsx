import { notFound } from "next/navigation";
import CategoryContent from "@/components/CategoryContent";

const libraryData: Record<
  string,
  { title: string; books: { name: string; size: string }[] }
> = {
  english: {
    title: "英语学习",
    books: [
      { name: "新概念英语（第一册）", size: "9.3 MB", file: "/books/新概念英语(第一册).pdf" },
      { name: "新概念英语（第二册）", size: "16.8 MB", file: "/books/新概念英语(第二册).pdf" },
      { name: "新概念英语（第三册）", size: "12.2 MB", file: "/books/新概念英语(第三册).pdf" },
      { name: "新概念英语（第四册）", size: "27.3 MB", file: "/books/新概念英语(第四册).pdf" },
    ],
  },
  business: {
    title: "经管",
    books: [
      { name: "富爸爸穷爸爸", size: "20.1 MB", file: "/books/富爸爸穷爸爸.pdf" },
      { name: "富爸爸穷爸爸（实践篇）", size: "19.2 MB", file: "/books/富爸爸穷爸爸（实践篇）.pdf" },
      { name: "穷查理宝典", size: "82.2 MB", file: "/books/穷查理宝典.pdf" },
    ],
  },
  literature: {
    title: "文学",
    books: [
      { name: "百年孤独 插图纪念版", size: "31.9 MB", file: "/books/百年孤独（插图纪念版）.pdf" },
      { name: "中国文化概况（文字增强版）", size: "52.3 MB", file: "/books/中国文化概况（文字增强版）.pdf" },
    ],
  },
};

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = libraryData[category];

  if (!data) notFound();

  return <CategoryContent title={data.title} books={data.books} />;
}
