import { z } from "zod";

export const categorySchema = z.object({
  categoryName: z.string().min(1, "Category name is required"),
  categoryDescription: z.string().min(1, "Category description is required"),
  // imageUrl: z.string().url("Please provide a valid image URL").optional(),
  imageUrl: z.string().url("Please provide a valid image URL").or(z.literal("")),

  // For uploaded file
  imageFile: z
    .instanceof(File)
    .optional()
    .refine((file) => !file || file.size <= 5 * 1024 * 1024, "File must be less than 5 MB"),
});