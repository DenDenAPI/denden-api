import { z } from "zod";

const ValueSchema = z.union([z.string().min(1), z.tuple([z.string().min(1), z.string().min(1)])]);
const SectionSchema = z.record(z.string(), ValueSchema);

const SectionsSchema = z.strictObject({
  occupations: SectionSchema,
  epithets: SectionSchema,
  aliases: SectionSchema,
  fruit_meanings: SectionSchema,
  arcs: SectionSchema,
  sagas: SectionSchema,
  species: SectionSchema,
  regions: SectionSchema,
  periods: SectionSchema,
  genders: SectionSchema.optional(),
  canons: SectionSchema.optional(),
  character_statuses: SectionSchema.optional(),
  crew_statuses: SectionSchema.optional(),
  organization_statuses: SectionSchema.optional(),
  ship_statuses: SectionSchema.optional(),
  relation_statuses: SectionSchema.optional(),
  relation_kinds: SectionSchema.optional(),
  arc_kinds: SectionSchema.optional(),
  episode_kinds: SectionSchema.optional(),
  fruit_types: SectionSchema.optional(),
  fruit_sub_types: SectionSchema.optional(),
  crews: SectionSchema.optional(),
  organizations: SectionSchema.optional(),
  locations: SectionSchema.optional(),
  ships: SectionSchema.optional(),
  devil_fruits: SectionSchema.optional(),
});

/** `i18n/es/glossary.yaml`: the Spanish text of each English term or code, by section. */
export const GlossaryFileSchema = SectionsSchema;

export type GlossarySection = keyof z.infer<typeof SectionsSchema>;

/** `i18n/es/reviewed.yaml`: the terms or codes whose Spanish text a person has reviewed, by section. */
export const ReviewedSchema = z.partialRecord(SectionsSchema.keyof(), z.array(z.string().min(1)));

/** The glossary asset the API serves: the glossary file plus its reviewed terms. */
export const GlossarySchema = SectionsSchema.extend({ reviewed: ReviewedSchema.optional() });

export type Glossary = z.infer<typeof GlossarySchema>;
