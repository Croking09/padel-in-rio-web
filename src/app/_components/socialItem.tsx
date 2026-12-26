import Link from "next/link";
import { cn } from "@/lib/utils";

export default function SocialItem({
  className,
  icon,
  href,
  text,
}: {
  className?: string;
  icon: React.ReactNode;
  href?: string;
  text: string;
}) {
  const styles: string = cn(
    "flex min-h-comfortable items-center gap-3 rounded-md px-2 text-left text-sm font-medium",
    href && "action-feedback hover:underline active:bg-accent",
    className,
  );
  const content: React.ReactNode = (
    <>
      <span aria-hidden="true" className="shrink-0">
        {icon}
      </span>
      <span className="wrap-anywhere">{text}</span>
    </>
  );

  if (!href) return <span className={styles}>{content}</span>;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles}
    >
      {content}
    </Link>
  );
}
