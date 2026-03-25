import { useEffect, useRef, useState } from "react";
import M0 from "./afzalImdadSVGs/M0";
import A1 from "./afzalImdadSVGs/A1";
import N2 from "./afzalImdadSVGs/N2";
import A3 from "./afzalImdadSVGs/A3";
import P4 from "./afzalImdadSVGs/P4";
import R5 from "./afzalImdadSVGs/R5";
import I6 from "./afzalImdadSVGs/I6";
import Y7 from "./afzalImdadSVGs/Y7";
import A8 from "./afzalImdadSVGs/A8";

const SvgWrapper = ({ SVG, className, ...rest }) => (
  <div
    {...rest}
    className={`ai-afzal-imdad-parallax ${className}`}
  >
    <SVG />
  </div>
)

export default function AfzalImdad({ }) {
  const ref = useRef()

  const [mount, handleMount] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll()
  }, []);

  const isInViewport = () => {
    const rect = ref?.current?.getBoundingClientRect();
    return (rect?.top < window.innerHeight / 2)
  }

  const handleScroll = () => {
    handleMount(isInViewport())
  }

  return (
    <div ref={ref} className={`ai-afzal-imdad ${mount ? 'ai-afzal-imdad-visible' : ''}`}>
      <SvgWrapper className="ai_svg_M0" SVG={M0} />
      <SvgWrapper className="ai_svg_A1" SVG={A1} />
      <SvgWrapper className="ai_svg_N2" SVG={N2} />
      <SvgWrapper className="ai_svg_A3" SVG={A3} />
      <SvgWrapper className="ai_svg_P4" SVG={P4} />
      <SvgWrapper className="ai_svg_R5" SVG={R5} />
      <SvgWrapper className="ai_svg_I6" SVG={I6} />
      <SvgWrapper className="ai_svg_Y7" SVG={Y7} />
      <SvgWrapper className="ai_svg_A8" SVG={A8} />
    </div>
  )
}
