import { notFound } from "next/navigation";
import { getLinkResolver, getPost } from "@/libs/cosense";
import { formatDate } from "@/libs/date";
import CosenseContent from "@/components/CosenseContent";
import "@/styles/cosense-content.css";

// Cosense の更新を 5 分ごとに取り込む（libs/cosense.ts の REVALIDATE_SECONDS と揃える）
export const revalidate = 300;

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ArticleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();
  const resolveLink = await getLinkResolver();

  return (
    <div style={{ padding: "40px" }}>
      <h1>{post.title}</h1>
      <div className="cosense-date">{formatDate(post.publishedAt)}</div>
      <CosenseContent blocks={post.blocks} resolveLink={resolveLink} />
    </div>
  );
}
