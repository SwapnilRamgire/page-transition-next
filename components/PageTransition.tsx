"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { gsap } from "gsap";

type Props = {
  children: React.ReactNode;
  blockCount?: number;
};

const PageTransition = ({ children, blockCount = 6 }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);
  const isTransitioning = useRef<boolean>(false);

  // animate blocks covering the page
  const coverPage = useCallback(
    (url: string) => {
      const tl = gsap.timeline({
        onComplete: () => router.push(url),
      });

      tl.to(blocksRef.current, {
        scaleY: 1,
        duration: 0.3,
        stagger: 0.1,
        ease: "power1.inOut",
        transformOrigin: "top",
      });
    },
    [router]
  );

  // animate blocks revealing the page
  const revealPage = () => {
    gsap.set(blocksRef.current, {
      scaleY: 1,
      transformOrigin: "bottom",
    });

    gsap.to(blocksRef.current, {
      scaleY: 0,
      duration: 0.3,
      stagger: 0.1,
      ease: "power1.inOut",
      transformOrigin: "bottom",
      onComplete: () => {
        isTransitioning.current = false;
      },
    });
  };

  useEffect(() => {
    gsap.set(blocksRef.current, { scaleY: 0, transformOrigin: "top" });

    revealPage();

    const handleRouteChange = (url: string) => {
      if (isTransitioning.current) return;
      isTransitioning.current = true;
      coverPage(url);
    };

    const clickHandler = (e: MouseEvent) => {
      e.preventDefault();

      const url = new URL((e.target as HTMLAnchorElement).href).pathname;
      if (url === pathname) return;

      handleRouteChange(url);
    };

    const links = document.querySelectorAll(".nav-link");
    links.forEach((link) =>
      (link as HTMLAnchorElement).addEventListener("click", clickHandler)
    );

    return () => {
      links.forEach((link) =>
        (link as HTMLAnchorElement).removeEventListener("click", clickHandler)
      );
      gsap.globalTimeline.clear();
    };
  }, [pathname, router, coverPage]);

  return (
    <>
      <div ref={overlayRef} className="transition-overlay">
        {Array.from({ length: blockCount }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              blocksRef.current[i] = el;
            }}
            className="block"
          />
        ))}
      </div>
      {children}
    </>
  );
};

export default PageTransition;
