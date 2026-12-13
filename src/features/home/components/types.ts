import type { ReactNode, ReactElement, SVGProps } from "react";

export type IconCardType = "socios" | "torneos" | "ligas";

export type IconCardProps = {
  title: ReactNode;
  subtitle: string;
  icon: ReactElement<SVGProps<SVGSVGElement>>;
};
