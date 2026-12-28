import { getCookiePolicy } from "@/app/actions/document-actions";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default async function Page() {
  const cookiePolicy: string = await getCookiePolicy();

  return (
    <div className="page-gutters">
      <h1 className="type-page-title text-center pt-8">Política de Cookies</h1>
      <article className="typeset typeset-docs mx-auto my-8 max-w-4xl wrap-anywhere">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {cookiePolicy}
        </ReactMarkdown>
      </article>
    </div>
  );
}
