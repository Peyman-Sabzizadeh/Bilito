import { Enums } from "./database";

export type CabinClassValue = Enums<"cabin_class_value">;

export type CabinClass = {
  value: CabinClassValue;
  class: string;
  class_en: string;
};
