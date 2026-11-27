import { profile } from "@/data/content";
import { GitHubIcon, LinkedInIcon, XIcon, MailIcon } from "./Icons";

export default function Social() {
  return (
    <ul className="social" aria-label="Social links">
      <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a></li>
      <li><a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a></li>
      <li><a href={profile.links.x} target="_blank" rel="noreferrer" aria-label="X"><XIcon /></a></li>
      <li><a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a></li>
    </ul>
  );
}
