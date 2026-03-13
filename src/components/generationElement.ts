import { html, svg } from "lit";
import { generationSecondarySpan } from "./spans/generationSecondarySpan";
import { NewDur, TemplatesObj } from "../type";
import { PowerFlowCardPlusConfig } from "../power-flow-card-plus-config";
import { computeIndividualFlowRate } from "../utils/computeFlowRate";
import { showLine } from "../utils/showLine";
import { GenerationObject } from "../states/raw/generation/getGenerationObject";
import { PowerFlowCardPlus } from "../power-flow-card-plus";
import { styleLine } from "../utils/styleLine";
import { checkShouldShowDots } from "../utils/checkShouldShowDots";

interface GenerationElementProps {
  newDur: NewDur;
  templatesObj: TemplatesObj;
  generationObj?: GenerationObject;
  displayState: string;
  index: number;
}

export const generationElement = (
  main: PowerFlowCardPlus,
  config: PowerFlowCardPlusConfig,
  { generationObj, templatesObj, displayState, newDur, index }: GenerationElementProps
) => {
  if (!generationObj) return html`<div class="spacer"></div>`;
  const duration = newDur.generation[index] || 0;
  return html`<div class="circle-container generation-source">
    <span class="label">${generationObj.name}</span>
    <div
      class="circle"
      @click=${(e: { stopPropagation: () => void; target: HTMLElement }) => {
        main.openDetails(e, generationObj?.field?.tap_action, generationObj?.entity);
      }}
      @keyDown=${(e: { key: string; stopPropagation: () => void; target: HTMLElement }) => {
        if (e.key === "Enter") {
          main.openDetails(e, generationObj?.field?.tap_action, generationObj?.entity);
        }
      }}
    >
      ${generationSecondarySpan(main.hass, main, config, templatesObj, generationObj, index)}
      ${generationObj.icon !== " " ? html` <ha-icon id="generation-${index}-icon" .icon=${generationObj.icon} />` : null}
      ${generationObj?.field?.display_zero_state !== false || (generationObj.state || 0) > (generationObj.displayZeroTolerance ?? 0)
        ? html` <span class="generation generation-${index}">
            ${generationObj?.showDirection
              ? html`<ha-icon class="small" .icon=${generationObj.invertAnimation ? "mdi:arrow-up" : "mdi:arrow-down"}></ha-icon>`
              : ""}${displayState}
          </span>`
        : ""}
    </div>
    ${showLine(config, generationObj.state || 0) && !config.entities.home?.hide
      ? html`
          <svg width="80" height="30">
            <path d="M40 -10 v50" id="generation-${index}" class="${styleLine(generationObj.state || 0, config)}" />
            ${checkShouldShowDots(config) && generationObj.state && generationObj.state >= (generationObj.displayZeroTolerance ?? 0)
              ? svg`<circle
          r="1.75"
          class="generation"
          vector-effect="non-scaling-stroke"
        >
          <animateMotion
            dur="${computeIndividualFlowRate(generationObj?.field?.calculate_flow_rate, duration)}s"
            repeatCount="indefinite"
            calcMode="linear"
            keyPoints=${generationObj.invertAnimation ? "1;0" : "0;1"}
            keyTimes="0;1"
          >
            <mpath xlink:href="#generation-${index}" />
          </animateMotion>
        </circle>`
              : ""}
          </svg>
        `
      : ""}
  </div>`;
};
