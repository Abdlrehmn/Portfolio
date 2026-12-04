import { HeroSceneLoader } from "@/components/visuals/hero-scene-loader";

export function HeroVisual() {
  return <div className="hero-art" aria-label="Abstract interactive neural network illustration" role="img">
    <div className="art-orbit orbit-one" />
    <div className="art-orbit orbit-two" />
    <div className="hero-canvas-fallback" aria-hidden="true" />
    <div className="art-core"><div className="core-inner" /><span className="core-spark spark-one" /><span className="core-spark spark-two" /><span className="core-spark spark-three" /></div>
    <HeroSceneLoader />
    <span className="art-label art-label-top">NEURAL / 001</span>
    <span className="art-label art-label-bottom">IDEAS INTO SYSTEMS <i /></span>
    <span className="art-cross cross-one">+</span>
    <span className="art-cross cross-two">+</span>
  </div>;
}
