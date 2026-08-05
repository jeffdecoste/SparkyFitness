import { z } from 'zod';

const tandoorIdSchema = z.number().int().positive();
const tandoorNumberSchema = z.number().nonnegative();

export const TandoorUnitSchema = z
  .object({
    id: tandoorIdSchema,
    name: z.string().min(1),
    plural_name: z.string().nullable(),
    description: z.string().nullable(),
    base_unit: z.string().nullable(),
    open_data_slug: z.string().nullable(),
  })
  .loose();

export const TandoorPropertyTypeSchema = z
  .object({
    id: tandoorIdSchema,
    name: z.string().min(1),
    unit: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    order: z.number().int().nonnegative().optional(),
    open_data_slug: z.string().nullable().optional(),
    fdc_id: tandoorIdSchema.nullable().optional(),
  })
  .loose();

export const TandoorFoodPropertySchema = z
  .object({
    id: tandoorIdSchema,
    property_amount: tandoorNumberSchema,
    property_type: TandoorPropertyTypeSchema,
  })
  .loose();

export const TandoorFoodSchema = z
  .object({
    id: tandoorIdSchema,
    name: z.string().min(1),
    properties: z.array(TandoorFoodPropertySchema).optional(),
    properties_food_amount: tandoorNumberSchema.optional(),
    properties_food_unit: TandoorUnitSchema.nullable().optional(),
  })
  .loose();

export const TandoorConversionSchema = z
  .object({
    food: z.string().min(1),
    unit: z.string().min(1),
    amount: tandoorNumberSchema,
  })
  .loose();

export const TandoorIngredientSchema = z
  .object({
    id: tandoorIdSchema,
    food: TandoorFoodSchema.nullable(),
    unit: TandoorUnitSchema.nullable(),
    amount: tandoorNumberSchema,
    conversions: z.array(TandoorConversionSchema).optional(),
    note: z.string(),
    order: z.number().int().nonnegative(),
    is_header: z.boolean(),
    no_amount: z.boolean(),
    original_text: z.string(),
  })
  .loose();

export const TandoorRecipeStepSchema = z
  .object({
    id: tandoorIdSchema,
    ingredients: z.array(TandoorIngredientSchema),
  })
  .loose();

export const TandoorFoodValueSchema = z
  .object({
    id: tandoorIdSchema,
    food: z.union([
      z
        .object({
          id: tandoorIdSchema,
          name: z.string().min(1),
        })
        .loose(),
      z.string().min(1),
    ]),
    value: tandoorNumberSchema.nullable(),
    missing_unit: z.literal(true).optional(),
    missing_conversion: z
      .object({
        base_unit: z
          .object({
            id: tandoorIdSchema,
            name: z.string().min(1),
          })
          .loose(),
        converted_unit: z
          .object({
            id: tandoorIdSchema,
            name: z.string().min(1),
          })
          .loose(),
      })
      .loose()
      .optional(),
  })
  .loose();

export const TandoorCalculatedFoodPropertySchema = z
  .object({
    id: tandoorIdSchema,
    name: z.string().min(1),
    description: z.string().nullable(),
    unit: z.string().nullable(),
    order: z.number().int().nonnegative(),
    food_values: z.record(z.string(), TandoorFoodValueSchema),
    total_value: tandoorNumberSchema,
    missing_value: z.boolean(),
    open_data_slug: z.string().nullable().optional(),
    fdc_id: tandoorIdSchema.nullable().optional(),
  })
  .loose();

export const TandoorRecipePropertySchema = z
  .object({
    id: tandoorIdSchema,
    property_amount: tandoorNumberSchema,
    property_type: TandoorPropertyTypeSchema,
  })
  .loose();

export const TandoorNutritionSchema = z
  .object({
    id: tandoorIdSchema,
    carbohydrates: tandoorNumberSchema,
    fats: tandoorNumberSchema,
    proteins: tandoorNumberSchema,
    calories: tandoorNumberSchema,
    source: z.string(),
  })
  .loose();

export const TandoorRecipeDetailSchema = z
  .object({
    id: tandoorIdSchema,
    name: z.string().min(1),
    source_url: z.string().nullable(),
    servings: z.number().int().nonnegative(),
    servings_text: z.string().nullable(),
    nutrition: TandoorNutritionSchema.nullable(),
    properties: z.array(TandoorRecipePropertySchema),
    food_properties: z.record(z.string(), TandoorCalculatedFoodPropertySchema),
    steps: z.array(TandoorRecipeStepSchema),
  })
  .loose();

export const TandoorRecipeOverviewSchema = z
  .object({
    id: tandoorIdSchema,
    name: z.string().min(1),
  })
  .loose();

function tandoorPaginatorSchema<T extends z.ZodType>(itemSchema: T) {
  return z
    .object({
      count: z.number().int().nonnegative(),
      next: z.string().nullable(),
      previous: z.string().nullable(),
      results: z.array(itemSchema),
    })
    .loose();
}

export const TandoorRecipeSearchResponseSchema = tandoorPaginatorSchema(
  TandoorRecipeOverviewSchema
);

export const TandoorPropertyTypeResponseSchema = tandoorPaginatorSchema(
  TandoorPropertyTypeSchema
);

export type TandoorPropertyType = z.infer<typeof TandoorPropertyTypeSchema>;
export type TandoorRecipe = z.infer<typeof TandoorRecipeDetailSchema>;
export type TandoorRecipeOverview = z.infer<typeof TandoorRecipeOverviewSchema>;
