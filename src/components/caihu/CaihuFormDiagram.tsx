interface CaihuFormDiagramProps {
  src: string;
  caption?: string;
}

/**
 * Original reading overlay on the supplied artifact photograph. Marks the small
 * mouth, neck, round belly, paired tubular lugs and painted surface. It is an
 * interpretation diagram, not an archaeological survey drawing.
 */
export function CaihuFormDiagram({ src, caption = '小口、收颈、鼓腹与双侧贯耳' }: CaihuFormDiagramProps) {
  return (
    <figure className="form-diagram gui-diagram caihu-diagram caihu-form-diagram">
      <div className="form-diagram__frame gui-diagram__frame">
        <div className="gui-diagram__stage gui-diagram__stage--caihu">
          <img className="gui-diagram__image" src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <svg className="gui-diagram__overlay" viewBox="0 0 769 765" fill="none" aria-hidden="true">
            <g className="caihu-diagram__mouth">
              <path d="M 270 96 C 310 64 430 60 476 98" />
              <path d="M 262 162 C 330 138 460 140 520 178" opacity=".7" />
            </g>
            <g className="caihu-diagram__belly">
              <path d="M 206 328 C 278 244 500 244 566 330" />
              <path d="M 182 442 C 242 566 508 572 574 446" opacity=".7" />
            </g>
            <g className="caihu-diagram__lugs">
              <path d="M 52 260 C 98 232 143 248 147 292 C 150 336 107 362 64 346" />
              <path d="M 726 256 C 678 230 638 248 632 292 C 627 336 670 362 714 344" />
            </g>
            <g className="caihu-diagram__paint">
              <path d="M 246 426 L 330 390 L 414 438 L 486 398" />
              <path d="M 268 480 L 348 450 L 432 492" opacity=".7" />
              <path d="M 306 360 L 364 322 L 442 358" opacity=".6" />
            </g>
            <g className="gui-diagram__marker">
              <circle cx="380" cy="92" r="17" />
              <text x="380" y="99">1</text>
              <circle cx="312" cy="330" r="17" />
              <text x="312" y="337">2</text>
              <circle cx="94" cy="294" r="17" />
              <text x="94" y="301">3</text>
              <circle cx="548" cy="452" r="17" />
              <text x="548" y="459">4</text>
            </g>
          </svg>
        </div>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>形态示意 · 非考古测绘</span>
        <div className="gui-diagram__legend">
          <span><em>1</em> 小口与收颈</span>
          <span><em>2</em> 鼓腹</span>
          <span><em>3</em> 双侧贯耳</span>
          <span><em>4</em> 器身彩绘</span>
        </div>
      </figcaption>
    </figure>
  );
}
