import z from "zod";

export const CLIENT_STATUS = ["Active", "Lead", "Past"] as const;
const normalize = (value: string) => value.trim().toLowerCase();

export const clientFormSchema = (existingCompanies: string[]) => {
  //Here, we could compare against the normalized array directly, but Set.has() is faster than Array.includes()
  const companiesNameSet = new Set(existingCompanies.map(normalize));

  return z.object({
    name: z.string().min(3, "Name must be at least 3 character requied"),
    companyName: z
      .string()
      .min(1, "Company name is required")
      .refine(
        (value) => !companiesNameSet.has(normalize(value)),
        "This company already exist",
      ),
    contactEmail: z.email("Enter a valid email"),
    clientStatus: z.enum(CLIENT_STATUS),
  });
};

export type clientFormData = z.infer<ReturnType<typeof clientFormSchema>>;
