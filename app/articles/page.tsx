import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/libs/cosense";
import styles from "../../styles/page.module.css";

// Cosense の更新を 5 分ごとに取り込む（libs/cosense.ts の REVALIDATE_SECONDS と揃える）
export const revalidate = 300;

export default async function ArticleListPage() {
  try {
    const articles = await getAllPosts();

    return (
      <div className={styles.ArticleBox}>
        <h1>記事一覧</h1>
        <ul className={styles.ul}>
          {articles.map((article) => (
            <div className={styles.Skill_Box} key={article.id}>
              <div className={styles.Article_item}>
                <li style={{ marginBottom: "20px" }}>
                  <Link href={`/articles/${article.id}`}>
                    <div
                      style={{
                        paddingTop: "20px",
                        paddingBottom: "20px",
                        cursor: "pointer",
                      }}
                    >
                      {article.eyecatch && (
                        // Cosense の画像は Gyazo など任意のホストを指すため最適化しない
                        <Image
                          src={article.eyecatch.url}
                          alt={article.title}
                          width={288}
                          height={162}
                          unoptimized
                          style={{ objectFit: "cover" }}
                        />
                      )}
                      <h2 style={{ width: "288px", wordWrap: "break-word" }}>{article.title}</h2>
                    </div>
                  </Link>
                </li>
              </div>
            </div>
          ))}
        </ul>
      </div>
    );
  } catch (error) {
    console.error("Error fetching articles:", error);
    return <div>記事の取得に失敗しました。</div>;
  }
}
