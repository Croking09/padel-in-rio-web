import Image, { type StaticImageData } from "next/image";
import type { ReactElement } from "react";
import gmailIcon from "./gmail.svg";
import instagramIcon from "./instagram.png";
import whatsappIcon from "./whatsapp.svg";

type ContactIconProps = { className?: string };

function ContactIcon({
  src,
  className,
}: ContactIconProps & { src: StaticImageData }): ReactElement {
  return (
    <Image src={src} alt="" width={32} height={32} className={className} />
  );
}

export function Gmail(props: ContactIconProps): ReactElement {
  return <ContactIcon {...props} src={gmailIcon} />;
}

export function Instagram(props: ContactIconProps): ReactElement {
  return <ContactIcon {...props} src={instagramIcon} />;
}

export function WhatsApp(props: ContactIconProps): ReactElement {
  return <ContactIcon {...props} src={whatsappIcon} />;
}
