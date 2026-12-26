import { z } from "zod";

export const PROFILE_LIMITS = {
  FIRST_NAME: { MIN: 2, MAX: 15 },
  LAST_NAME: { MIN: 2, MAX: 15 },
  HEADLINE: { MIN: 10, MAX: 100 },
  SKILLS: { MIN: 3, MAX: 20 },
} as const;

/* -------------------------------------------------------------------------- */
/*                                BASIC INFO                                  */
/* -------------------------------------------------------------------------- */

export const basicInformationSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(
      PROFILE_LIMITS.FIRST_NAME.MIN,
      `First name must be ${PROFILE_LIMITS.FIRST_NAME.MIN} - ${PROFILE_LIMITS.FIRST_NAME.MAX} chars`
    )
    .max(
      PROFILE_LIMITS.FIRST_NAME.MAX,
      `First name must be ${PROFILE_LIMITS.FIRST_NAME.MIN} - ${PROFILE_LIMITS.FIRST_NAME.MAX} chars`
    ),

  lastName: z
    .string()
    .trim()
    .min(
      PROFILE_LIMITS.LAST_NAME.MIN,
      `Last name must be ${PROFILE_LIMITS.LAST_NAME.MIN} - ${PROFILE_LIMITS.LAST_NAME.MAX} chars`
    )
    .max(
      PROFILE_LIMITS.LAST_NAME.MAX,
      `Last name must be ${PROFILE_LIMITS.LAST_NAME.MIN} - ${PROFILE_LIMITS.LAST_NAME.MAX} chars`
    ),
});

export type BasicInformationFormData = z.infer<typeof basicInformationSchema>;

/* -------------------------------------------------------------------------- */
/*                           PROFESSIONAL DETAILS                             */
/* -------------------------------------------------------------------------- */

export const professionalDetailsSchema = z.object({
  headline: z
    .string({ error: "Headline must not be empty." })
    .min(PROFILE_LIMITS.HEADLINE.MIN, `Headline must be at least ${PROFILE_LIMITS.HEADLINE.MIN} chars`)
    .max(PROFILE_LIMITS.HEADLINE.MAX, `Headline must not exceed ${PROFILE_LIMITS.HEADLINE.MAX} chars`),
});

export type ProfessionalDetailsFormData = z.infer<typeof professionalDetailsSchema>;

/* -------------------------------------------------------------------------- */
/*                           RESUME DETAILS                                   */
/* -------------------------------------------------------------------------- */

export const resumeSchema = z.object({
  resumeUrl: z.string().trim().optional(),
});

export type ResumeFormData = z.infer<typeof resumeSchema>;

/* -------------------------------------------------------------------------- */
/*                                   SKILLS                                   */
/* -------------------------------------------------------------------------- */

export const skillsSchema = z.object({
  skills: z
    .array(z.number())
    .min(PROFILE_LIMITS.SKILLS.MIN, `Add at least ${PROFILE_LIMITS.SKILLS.MIN} skills`)
    .max(PROFILE_LIMITS.SKILLS.MAX, `Cannot add more than ${PROFILE_LIMITS.SKILLS.MAX} skills`),
});

export type SkillsFormData = z.infer<typeof skillsSchema>;
