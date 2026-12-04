import { siteConfig } from "@/config";
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "./Icons";

type Props = { linkClassName: string; iconClassName: string };

export default function SocialLinks({ linkClassName, iconClassName }: Props) {
  const { social } = siteConfig;
  const style = { "--accent-color": siteConfig.accentColor } as React.CSSProperties;
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <>
      {social.email && (
        <a href={`mailto:${social.email}`} aria-label="Email" className={linkClassName} style={style}>
          <MailIcon className={iconClassName} />
        </a>
      )}
      {social.linkedin && (
        <a href={social.linkedin} {...external} aria-label="LinkedIn" className={linkClassName} style={style}>
          <LinkedInIcon className={iconClassName} />
        </a>
      )}
      {social.twitter && (
        <a href={social.twitter} {...external} aria-label="Twitter" className={linkClassName} style={style}>
          <XIcon className={iconClassName} />
        </a>
      )}
      {social.github && (
        <a href={social.github} {...external} aria-label="GitHub" className={linkClassName} style={style}>
          <GitHubIcon className={iconClassName} />
        </a>
      )}
    </>
  );
}
