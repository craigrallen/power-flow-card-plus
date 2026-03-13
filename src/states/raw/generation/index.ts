import { HomeAssistant } from "custom-card-helpers";
import { getEntityStateWatts } from "@/states/utils/getEntityStateWatts";
import { GenerationDeviceType } from "@/type";
import { isNumberValue } from "@/utils/utils";
import { getEntityStateObj } from "@/states/utils/getEntityStateObj";

export const getGenerationState = (hass: HomeAssistant, field: GenerationDeviceType) => {
  const entity: string = field?.entity;

  if (entity === undefined) return null;

  const generationStateWatts = getEntityStateWatts(hass, entity);

  return Math.abs(generationStateWatts);
};

export const getGenerationSecondaryState = (hass: HomeAssistant, field: GenerationDeviceType) => {
  if (typeof field?.entity !== "string") return null;

  const entityObj = getEntityStateObj(hass, field?.secondary_info?.entity);
  const secondaryState = entityObj?.state;

  if (isNumberValue(secondaryState)) return Number(secondaryState);

  return secondaryState;
};
