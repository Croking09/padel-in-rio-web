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
      <p className="mx-auto max-w-4xl px-4 py-8 text-center">
        Este documento no está disponible. Prueba más tarde.
      </p>
    );
  }

  return (
    <article className="typeset typeset-docs mx-auto max-w-4xl px-4 py-8">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{policy}</ReactMarkdown>
    </article>
  );
}
