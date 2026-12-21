import { ContentError } from "@/shared/components/content-error";
import { getCookiePolicy } from "@/app/actions/document-actions";
import { io } from "next/cache";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default async function CookiePolicyContent() {
  await io();

  let policy: string | undefined;

  try {
    policy = await getCookiePolicy();
  } catch {
    policy = undefined;
  }

  if (!policy?.trim()) {
    return (
      <div className="mx-auto my-8 max-w-4xl px-4">
        <ContentError message="Este documento no está disponible. Prueba más tarde." />
      </div>
    );
  }

  return (
    <article className="typeset typeset-docs content-section mx-auto my-8 w-[calc(100%-2rem)] max-w-4xl">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{policy}</ReactMarkdown>
    </article>
  );
}
