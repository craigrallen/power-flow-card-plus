import { HomeAssistant } from "custom-card-helpers";
import { html } from "lit";
import { PowerFlowCardPlus } from "@/power-flow-card-plus";
import { TemplatesObj } from "@/type";
import { displayValue } from "@/utils/displayValue";
import { isNumberValue } from "@/utils/utils";
import { baseSecondarySpan } from "./baseSecondarySpan";
import { GenerationObject } from "@/states/raw/generation/getGenerationObject";
import { PowerFlowCardPlusConfig } from "@/power-flow-card-plus-config";

export const generationSecondarySpan = (
  hass: HomeAssistant,
  main: PowerFlowCardPlus,
  config: PowerFlowCardPlusConfig,
  templatesObj: TemplatesObj,
  generation: GenerationObject,
  index: number
) => {
  const templateResult: string | undefined = templatesObj.generation[index];

  const value = generation?.secondary?.has
    ? displayValue(hass, config, generation?.secondary?.state, {
        unit: generation?.secondary?.unit || undefined,
        unitWhiteSpace: generation.secondary.unit_white_space,
        decimals: generation?.secondary?.decimals || 0,
        accept_negative: generation?.secondary?.accept_negative || false,
        watt_threshold: config.watt_threshold,
      })
    : undefined;

  const shouldShowSecondary = () => {
    if (!!templateResult) return true;
    if (generation?.secondary?.displayZero === true) return true;
    if (!generation?.secondary?.state) return false;
    if (!isNumberValue(generation?.secondary?.state)) return true;

    const toleranceSet = generation?.secondary?.displayZeroTolerance ?? 0;
    return (
      Number(generation.secondary.state) >= toleranceSet ||
      (generation.secondary.accept_negative && typeof Number(+generation.secondary.state) === "number")
    );
  };

  return html` ${shouldShowSecondary()
    ? html`${baseSecondarySpan({
        main: main,
        className: `generation-${index}`,
        entityId: generation?.secondary.entity || undefined,
        icon: generation?.secondary?.icon || undefined,
        value,
        template: templatesObj.generation[index] || undefined,
        tap_action: generation?.secondary?.tap_action || undefined,
      })}`
    : ""}`;
};
