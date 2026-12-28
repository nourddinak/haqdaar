import { z } from "zod";

export const AnswersSchema = z
  .object({
    ageYears: z.number().int().min(0).max(120),
    monthlyHouseholdIncomeInr: z.number().min(0),
    landOwnedAcres: z.number().min(0),
    rationCard: z.enum(["antyodaya", "priority", "other", "none"]),
    maritalStatus: z.enum(["married", "widowed", "single"]),
    hasDisability: z.boolean(),
    disabilityPercent: z.number().min(0).max(100).nullable(),
    alreadyReceivesGovernmentPension: z.boolean(),
    stateCode: z.string().min(2).max(3),
  })
  .refine((a) => !a.hasDisability || a.disabilityPercent !== null, {
    message: "disabilityPercent is required when hasDisability is true",
    path: ["disabilityPercent"],
  });

export type Answers = z.infer<typeof AnswersSchema>;
