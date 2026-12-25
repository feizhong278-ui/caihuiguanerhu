interface CaihuLugDiagramProps {
  src: string;
  caption?: string;
}

/**
 * Original reading overlay on the supplied shoulder detail. The paired tubular
 * lugs can take a cord; this supplies the handling handhold described in the
 * archive. It is not a measured cord reconstruction.
 */
export function CaihuLugDiagram({ src, caption = '双侧贯耳 · 穿绳与提携' }: CaihuLugDiagramProps) {
  return (
    <figure className="form-diagram gui-diagram caihu-diagram caihu-lug-diagram">
      <div className="form-diagram__frame gui-diagram__frame">
        <div className="gui-diagram__stage gui-diagram__stage--fire">
          <img className="gui-diagram__image" src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <svg className="gui-diagram__overlay" viewBox="0 0 640 480" fill="none" aria-hidden="true">
            <g className="caihu-lug-diagram__rope">
              <path d="M 74 188 C 126 164 176 176 180 218 C 184 260 140 286 96 268" />
              <path d="M 454 184 C 510 160 560 176 562 220 C 564 264 518 288 472 268" />
              <path d="M 104 272 C 160 328 270 330 322 296" opacity=".55" />
              <path d="M 438 268 C 402 328 314 332 274 304" opacity=".55" />
              <path d="M 180 218 C 240 242 388 242 462 218" strokeDasharray="4 9" opacity=".55" />
            </g>
            <g className="caihu-lug-diagram__lugs">
              <path d="M 92 180 C 140 158 178 178 184 216" />
              <path d="M 444 178 C 492 156 534 176 540 216" />
            </g>
            <g className="gui-diagram__marker">
              <circle cx="135" cy="222" r="16" />
              <text x="135" y="228">1</text>
              <circle cx="320" cy="280" r="16" />
              <text x="320" y="286">2</text>
            </g>
          </svg>
        </div>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>功能示意 · 非考古测绘</span>
        <div className="gui-diagram__legend">
          <span><em>1</em> 贯耳孔道</span>
          <span><em>2</em> 穿绳与提携</span>
        </div>
      </figcaption>
    </figure>
  );
}
