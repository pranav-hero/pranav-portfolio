"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealProps = React.ComponentProps<"div"> & {
  /** Delay in milliseconds, used to stagger siblings. */
  delay?: number;
  /** How much of the element must be visible before it animates in. */
  threshold?: number;
  /** Rendered element. Use `li`/`figure` when the parent expects that child. */
  as?: "div" | "li" | "article" | "figure";
};

/**
 * Progressive scroll reveal. Visibility is written straight to the DOM as a
 * data attribute, so revealing forty elements costs zero React renders. The
 * content is always in the markup; CSS supplies the final state for reduced
 * motion and a `<noscript>` rule covers browsers without JS.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  threshold = 0.12,
  as: Tag = "div",
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const show = () => {
      element.dataset.visible = "true";
    };

    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  // Widened so the polymorphic element accepts the shared DOM props.
  const Component = Tag as React.ElementType;

  return (
    <Component
      ref={ref}
      className={cn("reveal", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Component>
  );
}
