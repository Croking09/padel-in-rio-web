import { Empty, EmptyHeader, EmptyTitle } from "@/shared/components/ui/empty";
import { getCookiePolicy } from "@/app/actions/document-actions";
import { io } from "next/cache";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default async function CookiePolicyContent() {
  await io();

  let policy: string;
  try {
    policy = await getCookiePolicy();
  } catch {
    return (
      <Empty className="bg-card mx-auto my-8 w-[calc(100%-2rem)] max-w-4xl border border-dashed">
        <EmptyHeader>
          <EmptyTitle>
            Este documento no está disponible. Prueba más tarde.
          </EmptyTitle>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <article className="typeset typeset-docs content-section mx-auto my-8 w-[calc(100%-2rem)] max-w-4xl">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{policy}</ReactMarkdown>
    </article>
  );
}
