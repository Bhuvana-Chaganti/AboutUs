import EyeSection from "@/components/EyeSection";
import {
  EyeCanvasSM,
  EyeCanvasMD,
  EyeCanvasLG,
} from "@/components/EyeCanvas";


export default function AboutUs() {
  return (
    <section className="relative min-h-screen w-full bg-black text-white overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-12 pt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">

          {/* LEFT — EYE (RESPONSIVE) */}
<div className="relative h-[70vh] md:h-[80vh] lg:h-[90vh] flex items-center justify-center">

  {/* SMALL SCREENS */}
  <div className="block md:hidden w-full h-full">
    <EyeCanvasSM />
  </div>

  {/* MEDIUM SCREENS */}
  <div className="hidden md:block lg:hidden w-full h-full">
    <EyeCanvasMD />
  </div>

  {/* LARGE SCREENS */}
  <div className="hidden lg:block w-full h-full">
    <EyeCanvasLG />
  </div>

</div>


          {/* RIGHT — ABOUT */}
          <div id="about-anchor" className="relative max-w-xl">
            <div className="absolute left-0 top-0 h-full w-px bg-[#d4af37]/40" />

            <div className="pl-12">
              <h4 className="mb-10 text-[#d4af37] tracking-[0.4em] text-sm">
                ABOUT US
              </h4>

              <p className="mb-8 text-xl leading-relaxed text-gray-100">
                RECSTACY is not just a fest — it is a convergence of minds,
                motion, and meaning.
              </p>

              <p className="mb-12 text-base leading-relaxed text-gray-400">
                Born from curiosity and driven by creativity, RECSTACY 2026
                is where technology meets imagination.
              </p>

              <span className="text-xs italic tracking-widest text-[#d4af37]">
                This is not an event. This is a signal.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
