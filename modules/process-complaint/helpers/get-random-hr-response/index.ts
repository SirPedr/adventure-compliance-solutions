import { getRandomIntBetween } from "@/lib/get-random-int-between";
import { RESPONSE_TEMPLATES } from "../../consts/response-templates";

export const getRandomHrResponse = () => {
  const randomIndex = getRandomIntBetween(0, RESPONSE_TEMPLATES.length - 1);

  return RESPONSE_TEMPLATES[randomIndex];
};
