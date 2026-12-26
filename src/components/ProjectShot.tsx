import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/data/projects";

/** The project screenshot. It grows into place when moving from the homepage to the project page. */
export function ProjectShot({ project: p, sizes, preload }: { project: Project; sizes: string; preload?: boolean }) {
  if (!p.image) return null;
  return (
    <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
      <Image
        src={p.image.src}
        alt={p.image.alt}
        width={p.image.width}
        height={p.image.height}
        sizes={sizes}
        preload={preload}
        className="h-auto w-full"
      />
    </ViewTransition>
  );
}
