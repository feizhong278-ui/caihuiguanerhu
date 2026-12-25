interface CaihuWaterDiagramProps {
  caption?: string;
}

/**
 * Original schematic of the water-connected Liangzhu city as described in the
 * archive: nine gates, eight of them water gates, with surrounding water works.
 * The layout is explanatory, not a map or archaeological survey.
 */
export function CaihuWaterDiagram({ caption = '良渚古城 · 水网、城门与水利' }: CaihuWaterDiagramProps) {
  const waterGates = [
    [150, 122], [320, 108], [490, 122],
    [630, 236], [630, 352],
    [490, 472], [320, 492], [150, 472],
  ];
  return (
    <figure className="form-diagram gui-diagram caihu-diagram caihu-water-diagram">
      <div className="form-diagram__frame gui-diagram__frame">
        <div className="gui-diagram__stage gui-diagram__stage--fire">
          <svg className="caihu-water-diagram__stage" viewBox="0 0 640 480" fill="none" aria-hidden="true">
            <g className="caihu-water-diagram__river">
              <path d="M 0 58C 112 96 164 36 260 64S 420 116 640 50" />
              <path d="M 0 410C 128 372 196 438 310 408S 486 370 640 414" opacity=".65" />
              <path d="M 40 0C 62 90 112 124 106 232S 76 388 32 480" opacity=".35" />
              <path d="M 606 0C 580 88 544 130 550 236S 586 394 612 480" opacity=".35" />
            </g>
            <g className="caihu-water-diagram__city">
              <path d="M 156 148H 484V 464H 156Z" />
              <path d="M 194 184H 446V 430H 194Z" opacity=".55" />
              <path d="M 194 262H 446M 194 308H 446" opacity=".38" />
              <path d="M 278 184V 430M 362 184V 430" opacity=".38" />
              <path d="M 288 244C 310 226 344 226 366 244" opacity=".6" />
            </g>
            <g className="caihu-water-diagram__dams">
              <path d="M 74 136C 122 118 178 132 214 164" />
              <path d="M 430 164C 470 134 522 124 566 138" />
              <path d="M 80 322C 124 310 168 314 214 328" opacity=".7" />
            </g>
            {waterGates.map(([x, y], i) => (
              <g key={i} className="caihu-water-diagram__gate">
                <rect x={x - 14} y={y - 9} width="28" height="18" rx="2" />
                <path d={`M${x - 10} ${y + 2}H ${x + 10}`} />
              </g>
            ))}
            <g className="caihu-water-diagram__land-gate">
              <path d="M 302 464H 338V 480H 302Z" />
              <path d="M 314 470V 480M 326 470V 480" />
            </g>
            <g className="gui-diagram__marker">
              <circle cx="150" cy="122" r="15" />
              <text x="150" y="128">1</text>
              <circle cx="320" cy="470" r="15" />
              <text x="320" y="476">2</text>
              <circle cx="112" cy="142" r="15" />
              <text x="112" y="148">3</text>
            </g>
            <text className="caihu-water-diagram__label" x="320" y="94">八座水城门</text>
          </svg>
        </div>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>水乡示意 · 非考古测绘</span>
        <div className="gui-diagram__legend">
          <span><em>1</em> 水城门（八座）</span>
          <span><em>2</em> 陆城门（一座）</span>
          <span><em>3</em> 水坝与高、低坝体系</span>
        </div>
      </figcaption>
    </figure>
  );
}
