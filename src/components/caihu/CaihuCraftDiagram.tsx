interface CaihuCraftDiagramProps {
  caption?: string;
}

/**
 * Original sequence diagram based on the archive's making narrative: clay
 * preparation, forming, lugs, painted surface, drying and firing.
 */
export function CaihuCraftDiagram({ caption = '泥料 · 成型 · 器耳 · 彩绘 · 烧制' }: CaihuCraftDiagramProps) {
  const steps = [
    { n: '01', title: '泥料', sub: '挑选、处理与揉炼' },
    { n: '02', title: '成型', sub: '壶口、壶颈与器腹' },
    { n: '03', title: '器耳', sub: '带孔道、左右对应' },
    { n: '04', title: '彩绘', sub: '表面修整与装饰' },
    { n: '05', title: '烧制', sub: '干燥成陶' },
  ];
  return (
    <figure className="form-diagram gui-diagram caihu-diagram caihu-craft-diagram">
      <div className="form-diagram__frame gui-diagram__frame">
        <div className="gui-diagram__stage gui-diagram__stage--fire">
          <svg className="caihu-craft-diagram__stage" viewBox="0 0 640 480" fill="none" aria-hidden="true">
            <g className="caihu-craft-diagram__line">
              <path d="M 44 246H 596" />
              <path d="M 70 246L 62 238M 70 246L 62 254" />
            </g>
            {steps.map((step, index) => {
              const x = 66 + index * 118;
              return (
                <g key={step.n} className="caihu-craft-diagram__step">
                  <circle cx={x} cy="246" r="26" />
                  <text x={x} y="252">{step.n}</text>
                  <text className="caihu-craft-diagram__title" x={x} y="320">{step.title}</text>
                  <text className="caihu-craft-diagram__sub" x={x} y="352">{step.sub}</text>
                </g>
              );
            })}
            <g className="caihu-craft-diagram__clay">
              <path d="M 40 118 C 74 76 128 86 142 122 C 128 164 76 174 40 138 Z" />
              <path d="M 84 112C 98 104 116 104 130 116" />
              <path d="M 80 134C 98 126 118 126 134 138" opacity=".7" />
            </g>
            <g className="caihu-craft-diagram__pot">
              <path d="M 530 112 C 556 94 584 100 594 120 L 586 154 C 612 174 616 204 594 222 H 522 C 500 204 504 174 530 154 Z" />
              <path d="M 532 142H 592M 528 196H 598" opacity=".6" />
            </g>
            <text className="caihu-craft-diagram__note" x="320" y="428">从一捧泥土，到一件可以盛水的陶壶</text>
          </svg>
        </div>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>工艺示意 · 非考古测绘</span>
        <div className="gui-diagram__legend">
          <span><em>1</em> 泥料准备</span>
          <span><em>2</em> 器形塑造</span>
          <span><em>3</em> 贯耳接合</span>
          <span><em>4</em> 表面彩绘</span>
          <span><em>5</em> 干燥与烧制</span>
        </div>
      </figcaption>
    </figure>
  );
}
