export type EcoActionType = "transport" | "energy" | "waste" | "food";

export interface EcoActionInput {
  type: EcoActionType;
  amount: number;
  unit: string;
}

export interface Co2eResult {
  co2eKg: number;
  unit: string;
}

const EMISSION_FACTORS: Record<EcoActionType, number> = {
  transport: 0.21,
  energy: 0.4,
  waste: 0.18,
  food: 0.9,
};

export function calculateCo2e(input: EcoActionInput): Co2eResult {
  const factor = EMISSION_FACTORS[input.type];
  return {
    co2eKg: Number((input.amount * factor).toFixed(2)),
    unit: "kgCO2e",
  };
}
