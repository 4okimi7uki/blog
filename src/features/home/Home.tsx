import { Layout } from "../../components/Layout";
import { formatJstDate } from "../../lib/date";
import { PostSummary } from "../../lib/microcms";

const icon = `

                    *******************
                ***************************
             *********************************
           *************************************
         *****************************************
        *******************************************
      ******  ********+  *******   *********   ******
      ******   ******    ********    *****+   *******
     *********    *   *************+   *    **********
     ***********+   ******************   *************
   +***********      ****************     +************+
   +*********   +***    **********    ***    **********+
   +*******   ********    ******   +********   ********+
   +*****+   ***********  ******  ***********  ********+
   +***************************************************+
   +******************************************      ***+
     **********************************             **
     *****************+                  *************
      *****             *****+  *******  ************
      *****     +*************  *********   *********
        ************************  ****+**   *******
         ***********************  *******   ******
           ***********************       *******
             *********************************
                ***************************
                    *******************

`;

export const Home = ({ posts }: { posts: PostSummary[] }) => (
  <Layout title="Mizuki Aoki" currentPath="/">
    <section class="hero">
      <div class="bio">
        <small class="comand">~ $ whoami</small>
        <h1>Mizuki Aoki</h1>
        <p>
          ソフトウェアエンジニアやってます。
          <br />
          個人でも、あったらいいなと思ったものを作ってます。
          <br />
          あ、筋トレもしてます。
        </p>
      </div>
      <div
        class="avatar"
        tabIndex="0"
        role="group"
        aria-label="ASCII アイコン。ドラッグまたは矢印キーで回転"
        title="ドラッグまたは矢印キーで回転"
      >
        <div class="fallback" aria-hidden="true">
          <div class="cube">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} class={`face f${i}`}>
                <pre>{icon}</pre>
              </div>
            ))}
          </div>
        </div>
        <canvas aria-hidden="true"></canvas>
      </div>
    </section>
    <section class="blog" aria-labelledby="blog-title">
      <small class="comand mb-4 block">~ $ ls -t posts</small>
      <h2 id="blog-title">Posts</h2>
      {posts.length ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <a class="post" href={`/posts/${post.id}`}>
                <time dateTime={post.publishedAt}>
                  {formatJstDate(post.publishedAt).replaceAll("-", ".")}
                </time>
                <strong>{post.title}</strong>
                <span class="arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>投稿データはありません</p>
      )}
    </section>
    <script src="/js/home.js" defer></script>
  </Layout>
);
