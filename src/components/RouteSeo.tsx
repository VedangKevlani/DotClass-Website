import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const CANONICAL_ORIGIN = "https://www.dotclassja.com";

const ROUTE_METADATA: Record<string, { title: string; description: string }> = {
  "/": {
    title: "DotClass Technology Solutions",
    description:
      "DotClass provides technology solutions that help Jamaican organizations build reliable, accessible digital experiences.",
  },
  "/about": {
    title: "About | DotClass",
    description:
      "Learn about DotClass and our approach to creating practical technology solutions for organizations in Jamaica.",
  },
  "/services": {
    title: "Services | DotClass",
    description:
      "Explore the digital and technology services DotClass provides to help organizations improve their online experiences.",
  },
  "/careers": {
    title: "Careers | DotClass",
    description:
      "Explore career opportunities at DotClass and help build useful, accessible technology for organizations and communities.",
  },
  "/contact": {
    title: "Contact | DotClass",
    description:
      "Contact DotClass to discuss your organization's technology needs and learn how our team can support your goals.",
  },
};

function upsertMeta(name: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.name = name;
    document.head.append(element);
  }
  element.content = content;
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.append(element);
  }
  element.href = href;
}

export default function RouteSeo() {
  const { pathname } = useLocation();
  const metadata = ROUTE_METADATA[pathname];

  useEffect(() => {
    const isPublicRoute = Boolean(metadata);
    document.title = metadata?.title ?? "Page Not Found | DotClass";
    upsertMeta(
      "description",
      metadata?.description ?? "The requested page could not be found on the DotClass website.",
    );
    upsertMeta("robots", isPublicRoute ? "index, follow" : "noindex, nofollow");
    upsertCanonical(
      pathname === "/" ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${pathname}`,
    );
  }, [metadata, pathname]);

  return null;
}
