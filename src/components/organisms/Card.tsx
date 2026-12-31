import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Tool } from "@/core/models";
import { getIcon } from "@/lib/iconMap";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/atoms/Badge";
import { SmartImage } from "@/components/atoms/SmartImage";
import { JupyterPreview } from "@/components/molecules/JupyterPreview";
import { TableauPreview } from "@/components/molecules/TableauPreview";
import { BrowserPreview } from "@/components/molecules/BrowserPreview";
import { PhoneFrame } from "@/components/molecules/PhoneFrame";

export type ProjectSlidePreview =
  | { type: "jupyter"; icon: string; iconAlt: string; label: string; code: string }
  | { type: "tableau"; icon: string; iconAlt: string; label: string }
  | { type: "phoneImage"; image: string; imageAlt: string; time: string };

export type RolePreview =
  | { type: "jupyter"; icon: string; iconAlt: string; label: string; code: string }
  | { type: "tableau"; icon: string; iconAlt: string; label: string }
  | { type: "browser"; title: string };

export type ProjectCardProps = {
  variant: "project";
  to: string;
  title: string;
  tagline: string;
  badge: string;
  badgeSize?: "skill" | "project";
  preview: ProjectSlidePreview;
};

export type RoleCardProps = {
  variant: "role";
  to: string;
  title: string;
  icon: string;
  homeTagline: string;
  colorClassName: string;
  preview: RolePreview;
  className?: string;
};

export type ToolCardProps = {
  variant: "tool";
  tool: Tool;
};

export type MediaCardProps =
  | { variant: "media"; image: string; alt: string; shape: "video"; className?: string }
  | { variant: "media"; image: string; alt: string; shape: "phone"; time: string };

export type CardProps = ProjectCardProps | RoleCardProps | ToolCardProps | MediaCardProps;

function renderPreview(preview: ProjectSlidePreview | RolePreview): ReactNode {
  switch (preview.type) {
    case "jupyter":
      return (
        <JupyterPreview
          icon={preview.icon}
          iconAlt={preview.iconAlt}
          label={preview.label}
          code={preview.code}
          variant="card"
        />
      );
    case "tableau":
      return (
        <TableauPreview
          icon={preview.icon}
          iconAlt={preview.iconAlt}
          label={preview.label}
          variant="card"
        />
      );
    case "phoneImage":
      return (
        <PhoneFrame
          image={preview.image}
          imageAlt={preview.imageAlt}
          time={preview.time}
          variant="card"
        />
      );
    case "browser":
      return <BrowserPreview title={preview.title} variant="role" />;
  }
}

export function Card(props: CardProps) {
  switch (props.variant) {
    case "project": {
      const badgeClass =
        props.badgeSize === "skill" ? "text-[8px] md:text-xs" : "text-xs";
      return (
        <Link to={props.to}>
          <div className="w-full h-full px-6 pt-1 text-white">
            <div className="w-full h-fit flex justify-between items-center">
              <h1 className="text-2xl md:text-4xl">{props.title}</h1>
              <Badge className={badgeClass}>{props.badge}</Badge>
            </div>
            <p className="text-sm md:text-2xl md:mt-1 font-zain">{props.tagline}</p>
            {renderPreview(props.preview)}
          </div>
        </Link>
      );
    }

    case "role": {
      const span = props.className;
      return (
        <Link
          to={props.to}
          className={cn(
            "w-full h-[16em] md:h-[24em] rounded-3xl overflow-hidden hover:translate-1.5 transition delay-150 ease-in-out duration-100 cursor-pointer",
            span,
          )}
        >
          <div className={cn("w-full h-[16em] md:h-[24em] rounded-3xl overflow-hidden", span)}>
            <div className={cn("w-full flex justify-start items-center h-12", props.colorClassName)}>
              <div className="w-fit h-full bg-vanilla flex gap-4 md:gap-2 px-4 justify-start items-center flex-nowrap rounded-br-3xl text-nowrap">
                {[props.icon].map((iconName) => {
                  const IconComponent = getIcon(iconName);
                  return IconComponent ? (
                    <IconComponent key={iconName} className="md:w-8 md:h-8 w-6 h-6" />
                  ) : null;
                })}
                <span className="text-[1.2em] md:text-[1.5em] mb-1">{props.title}</span>
              </div>
              <div className="w-full h-full bg-vanilla">
                <div className={cn("w-full h-full rounded-tl-3xl", props.colorClassName)}></div>
              </div>
            </div>
            <div className={cn("w-full h-full pl-14 pt-3 rounded-tl-3xl", props.colorClassName)}>
              <h1 className="font-zain md:text-[1.3em]">{props.homeTagline}</h1>
              {props.preview.type === "jupyter" ? (
                <JupyterPreview
                  icon={props.preview.icon}
                  iconAlt={props.preview.iconAlt}
                  label={props.preview.label}
                  code={props.preview.code}
                  variant="role"
                />
              ) : props.preview.type === "tableau" ? (
                <TableauPreview
                  icon={props.preview.icon}
                  iconAlt={props.preview.iconAlt}
                  label={props.preview.label}
                  variant="role"
                />
              ) : (
                <BrowserPreview title={props.preview.title} variant="role" />
              )}
            </div>
          </div>
        </Link>
      );
    }

    case "tool": {
      const { tool } = props;
      return (
        <a href={tool.url} className="w-full h-[5em] md:h-[7em] rounded-3xl col-span-2">
          <div className="w-full h-[5em] md:h-[7em] rounded-3xl col-span-2 bg-gradient-to-bl from-sky-300 to-sky-100 hover:translate-1.5 transition delay-150 ease-in-out duration-100 cursor-pointer flex items-center gap-3 md:gap-8 px-4 md:px-8 shadow-lg">
            <div className="w-12 h-12 md:w-16 md:h-16 relative">
              <SmartImage src={tool.icon} alt={tool.name} fill />
            </div>
            <div className="text-black">
              <h1 className="text-md md:text-2xl">{tool.name}</h1>
              <p className="hidden xl:block">{tool.description}</p>
            </div>
          </div>
        </a>
      );
    }

    case "media": {
      if (props.shape === "phone") {
        return <PhoneFrame image={props.image} imageAlt={props.alt} time={props.time} variant="detail" />;
      }
      return (
        <div
          className={cn(
            "w-full h-auto aspect-video relative overflow-hidden rounded-3xl",
            props.className,
          )}
        >
          <SmartImage src={props.image} alt={props.alt} fill />
        </div>
      );
    }
  }
}
