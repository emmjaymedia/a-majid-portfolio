import Image from "next/image";
import { site, type SiteLink } from "@/data/site";
import { RollLink, RollText } from "./roll-link";

function LinkGroup({ title, links }: { title: string; links: SiteLink[] }) {
  return (
    <section className="footer-group">
      <h2 className="mono label">{title}</h2>
      <ul>{links.map((link) => <li key={link.label}><RollLink link={link} letters={!link.href.startsWith("mailto:")} /></li>)}</ul>
    </section>
  );
}

export function SiteFooter() {
  const { socials, menu, contact, top } = site.footerLabels;
  return (
    <footer className="site-footer shell">
      <div className="footer-groups">
        <LinkGroup title={socials} links={site.socials} />
        <LinkGroup title={menu} links={site.navigation} />
        <section className="footer-group">
          <h2 className="mono label">{contact}</h2>
          <ul>
            <li>
              <a href={site.email.href} className="roll-link footer-email">
                <RollText label="Email Me" letters />
                <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li><RollLink link={site.phone} /></li>
          </ul>
        </section>
      </div>
      <Image {...site.wordmark} src="/media/abdulmajid-a-footer.svg" width={1490} height={280} sizes="90vw" className="wordmark" />
      <div className="footer-meta mono">
        <RollLink link={{ label: top, href: "#top" }} />
        <small>{site.copyright}</small>
      </div>
    </footer>
  );
}
