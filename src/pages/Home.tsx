import "../styles/theme.css";
import { useContent } from "../hooks/useContent";
import { Header } from "../components/phongvu/Header";
import { Hero } from "../components/phongvu/Hero";
import { DemoVideo } from "../components/phongvu/DemoVideo";
import { ProblemSection } from "../components/phongvu/ProblemSection";
import { Pipeline } from "../components/phongvu/Pipeline";
import { MetricsWorkflow } from "../components/phongvu/MetricsWorkflow";
import { Economics } from "../components/phongvu/Economics";
import { WhyReal } from "../components/phongvu/WhyReal";
import { FooterAsk } from "../components/phongvu/FooterAsk";

export default function Home() {
  const content = useContent();
  const { brandColor, showTexture } = content.theme;

  return (
    <div className="pv-page">
      <Header content={content.header} />
      <Hero content={content.hero} brandColor={brandColor} />
      <DemoVideo content={content.demo} brandColor={brandColor} />
      <ProblemSection content={content.problem} showTexture={showTexture} />
      <Pipeline content={content.pipeline} brandColor={brandColor} />
      <MetricsWorkflow content={content.metrics} brandColor={brandColor} />
      <Economics content={content.economics} brandColor={brandColor} />
      <WhyReal content={content.whyReal} />
      <FooterAsk content={content.footer} showTexture={showTexture} />
    </div>
  );
}
