import { z } from "zod";

/** The questions with a highest allowed number. The error message names both ends. */
export const NUMBER_RANGES = {
  ageYears: { min: 0, max: 120 },
  disabilityPercent: { min: 0, max: 100 },
} as const;

const { ageYears, disabilityPercent } = NUMBER_RANGES;

export const AnswersSchema = z
  .object({
    ageYears: z.number().int().min(ageYears.min).max(ageYears.max),
    monthlyHouseholdIncomeInr: z.number().min(0),
    landOwnedAcres: z.number().min(0),
    rationCard: z.enum(["antyodaya", "priority", "other", "none"]),
    maritalStatus: z.enum(["married", "widowed", "single"]),
    hasDisability: z.boolean(),
    disabilityPercent: z.number().min(disabilityPercent.min).max(disabilityPercent.max).nullable(),
    alreadyReceivesGovernmentPension: z.boolean(),
    stateCode: z.string().min(2).max(3),
  })
  .refine((a) => !a.hasDisability || a.disabilityPercent !== null, {
    message: "disabilityPercent is required when hasDisability is true",
    path: ["disabilityPercent"],
  });

export type Answers = z.infer<typeof AnswersSchema>;
