import z from "zod";
import { RoleType } from "@/common/types/role.types";
import { BillingCycle, PlanStatus } from "../types/plan.types";

export const PLAN_LIMITS = {
  NAME: { MIN: 1, MAX: 100 },
  CODE: { MIN: 1, MAX: 50 },
  DESCRIPTION: { MIN: 0, MAX: 500 },
  BADGE: { MIN: 0, MAX: 50 },
  CTA: { MIN: 1, MAX: 50 },
  FEATURE_NAME: { MIN: 1, MAX: 255 },
} as const;

export const planSchema = z.object({
  name: z
    .string()
    .trim()
    .min(PLAN_LIMITS.NAME.MIN, `Name must be ${PLAN_LIMITS.NAME.MIN} - ${PLAN_LIMITS.NAME.MAX} chars`)
    .max(PLAN_LIMITS.NAME.MAX, `Name must be ${PLAN_LIMITS.NAME.MIN} - ${PLAN_LIMITS.NAME.MAX} chars`),

  code: z
    .string()
    .trim()
    .min(PLAN_LIMITS.CODE.MIN, `Code must be ${PLAN_LIMITS.CODE.MIN} - ${PLAN_LIMITS.CODE.MAX} chars`)
    .max(PLAN_LIMITS.CODE.MAX, `Code must be ${PLAN_LIMITS.CODE.MIN} - ${PLAN_LIMITS.CODE.MAX} chars`),

  description: z
    .string()
    .trim()
    .min(PLAN_LIMITS.DESCRIPTION.MIN, `Description must be ${PLAN_LIMITS.DESCRIPTION.MIN} - ${PLAN_LIMITS.DESCRIPTION.MAX} chars`)
    .max(PLAN_LIMITS.DESCRIPTION.MAX, `Description must be ${PLAN_LIMITS.DESCRIPTION.MIN} - ${PLAN_LIMITS.DESCRIPTION.MAX} chars`),

  highlighted: z.boolean(),

  badge: z
    .string()
    .trim()
    .min(PLAN_LIMITS.BADGE.MIN, `Badge must be ${PLAN_LIMITS.BADGE.MIN} - ${PLAN_LIMITS.BADGE.MAX} chars`)
    .max(PLAN_LIMITS.BADGE.MAX, `Badge must be ${PLAN_LIMITS.BADGE.MIN} - ${PLAN_LIMITS.BADGE.MAX} chars`),

  cta: z
    .string()
    .trim()
    .min(PLAN_LIMITS.CTA.MIN, `CTA must be ${PLAN_LIMITS.CTA.MIN} - ${PLAN_LIMITS.CTA.MAX} chars`)
    .max(PLAN_LIMITS.CTA.MAX, `CTA must be ${PLAN_LIMITS.CTA.MIN} - ${PLAN_LIMITS.CTA.MAX} chars`),

  role: z.enum(RoleType),

  features: z
    .array(
      z.object({
        featureName: z
          .string()
          .trim()
          .min(PLAN_LIMITS.FEATURE_NAME.MIN, `Feature name must be ${PLAN_LIMITS.FEATURE_NAME.MIN} - ${PLAN_LIMITS.FEATURE_NAME.MAX} chars`)
          .max(PLAN_LIMITS.FEATURE_NAME.MAX, `Feature name must be ${PLAN_LIMITS.FEATURE_NAME.MIN} - ${PLAN_LIMITS.FEATURE_NAME.MAX} chars`),

        featureKey: z.string().nullable().optional(),

        featureValue: z.string().max(100).nullable().optional(),

        displayOrder: z.number().int("Display order must be an integer").min(0, "Display order cannot be negative"),
      }),
    )
    .min(1, "At least one feature is required"),

  pricingOptions: z
    .array(
      z.object({
        price: z.number().min(0, "Price cannot be negative"),
        currency: z.enum(["USD", "INR"]),
        billingCycle: z.enum(BillingCycle),
      }),
    )
    .min(1, "At least one pricing option is required"),
});

export type PlanFormData = z.infer<typeof planSchema>;

export const planDefaultValues: PlanFormData = {
  badge: "",
  name: "",
  code: "",
  cta: "",
  description: "",
  features: [],
  pricingOptions: [
    {
      price: 0,
      currency: "INR",
      billingCycle: BillingCycle.OneTime,
    },
    {
      price: 0,
      currency: "USD",
      billingCycle: BillingCycle.OneTime,
    },
  ],
  highlighted: false,
  role: RoleType.JOB_SEEKER,
};
