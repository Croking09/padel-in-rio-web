import {
  Instagram,
  Gmail,
  WhatsApp,
  Telegram,
} from "@/shared/components/icons";
import { cn } from "@/lib/utils";
import SocialItem from "./socialItem";

export default function Socials({ className }: { className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <SocialItem
        icon={<Gmail className="size-8" />}
        href="mailto:padelinrio@gmail.com"
        text="padelinrio@gmail.com"
      />

      <SocialItem
        icon={<Instagram className="size-8" />}
        href="https://www.instagram.com/padel.in.rio/"
        text="@padel.in.rio"
      />

      <SocialItem icon={<WhatsApp className="size-8" />} text="696 50 38 98" />

      <SocialItem
        icon={<Telegram className="w-8 h-8" />}
        href="https://t.me/Padel_in_Rio_bot"
        text="t.me/Padel_in_Rio_bot"
      />
    </div>
  );
}
