import type { Post } from "@/content/posts";
import { MonthStamp } from "./month-stamp";

/** Titles with dates; home.js shows each post's cover in a card that follows the pointer. */
export function PostList({ heading, base, posts }: { heading: string; base: string; posts: Post[] }) {
  return (
    <section className="mt-[2.4rem]">
      <h2 className="text-[15px] sm:text-base font-medium leading-[1.3] text-heading mb-[0.6rem]">{heading}</h2>
      <ul className="-mx-3 list-none">
        {posts.map((post) => (
          <li key={post.slug}>
            <a
              href={`${base}/${post.slug}`}
              className="flex items-baseline justify-between gap-6 rounded-lg px-3 py-[0.3rem] text-[15px] sm:text-base leading-[1.55] transition-colors duration-100 ease-out hover:bg-black/[0.035] active:bg-black/[0.06]"
              data-cover-image={post.cover}
              data-description={post.description}
            >
              <span className="min-w-0 text-heading">{post.title}</span>
              <span className="shrink-0 text-body tabular-nums">
                <MonthStamp date={post.date} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
