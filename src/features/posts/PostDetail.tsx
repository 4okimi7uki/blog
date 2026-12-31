import { MicroCMSContentId, MicroCMSDate, MicroCMSImage } from "microcms-js-sdk";

import { ChevronLeft, ChevronRight } from "../../assets/Icon";
import { Layout } from "../../components/Layout";
import { demoteH1 } from "../../lib/content";
import { formatJstDate } from "../../lib/date";
import { imageSrcSet, imageUrl } from "../../lib/image";
import { Post } from "../../lib/microcms";

type link = {
  id: string;
  title: string;
};

type Props = {
  post: Post & MicroCMSContentId & MicroCMSDate;
  prevPost: link | null;
  nextPost: link | null;
};

// The eyecatch box is h-75 (300px) with p-2, and the content column is at most ~690px wide
const EYECATCH_HEIGHT = 284;
const CONTENT_MAX_WIDTH = 690;
const EYECATCH_WIDTHS = [480, 720, 960, 1440];
const EYECATCH_PARAMS = { fm: "webp", q: 70 };

const Eyecatch = ({ image, alt }: { image: MicroCMSImage; alt: string }) => {
  // object-contain: a portrait image is limited by the box height, not the column width
  const maxWidth =
    image.width && image.height
      ? Math.min(CONTENT_MAX_WIDTH, Math.round((EYECATCH_HEIGHT * image.width) / image.height))
      : CONTENT_MAX_WIDTH;
  return (
    <div class="w-full h-75 bg-black overflow-hidden relative mb-8">
      <img
        src={imageUrl(image.url, { ...EYECATCH_PARAMS, w: 960 })}
        srcset={imageSrcSet(image.url, EYECATCH_WIDTHS, EYECATCH_PARAMS)}
        sizes={`(min-width: ${maxWidth + 32}px) ${maxWidth}px, 100vw`}
        width={image.width}
        height={image.height}
        alt={alt}
        fetchpriority="high"
        class="block h-full w-full object-contain absolute inset-0 z-1 p-2"
      />
      {/* Blurred backdrop: a tiny image is enough once it is blurred */}
      <img
        src={imageUrl(image.url, { fm: "webp", q: 30, w: 32 })}
        alt=""
        aria-hidden="true"
        class="block h-full w-full object-cover blur-[9px] opacity-40"
      />
    </div>
  );
};

export const PostDetail = ({ post, prevPost, nextPost }: Props) => {
  return (
    <Layout title={post?.title} currentPath="/posts" canonicalPath={`/posts/${post.id}`}>
      <div class="text-center flex flex-col gap-6 mb-4">
        <h1 class="text-3xl font-medium text-white">{post.title}</h1>
        <time datetime={post.publishedAt} class="text-[15px]">
          {formatJstDate(post.publishedAt)}
        </time>
      </div>
      {post.eyecatch?.url && <Eyecatch image={post.eyecatch} alt={post.title} />}
      <div class="border-line-default border-t pt-6">
        <div
          dangerouslySetInnerHTML={{ __html: demoteH1(post?.content) }}
          class="flex flex-col gap-1 prose"
        />
      </div>

      <div class="flex mt-8 border-t-2 border-line-default py-3">
        {prevPost && (
          <a href={`/posts/${prevPost.id}`} class="flex gap-0.5 items-center w-[50%]">
            <ChevronLeft />
            <span class="inline-block max-w-full truncate">{prevPost.title}</span>
          </a>
        )}
        {nextPost && (
          <a
            href={`/posts/${nextPost.id}`}
            class="ml-auto flex gap-0.5 justify-end items-center truncate w-[50%]"
          >
            <span class="inline-block max-w-full truncate">{nextPost.title}</span>
            <ChevronRight />
          </a>
        )}
      </div>
    </Layout>
  );
};
