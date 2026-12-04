"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/components/visuals/hero-scene").then((module) => module.HeroScene), {
  ssr: false,
  loading: () => null,
});

export function HeroSceneLoader() {
  return <HeroScene />;
}
