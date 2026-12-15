import z from "zod";

export const CLIENT_STATUS = ["Active", "Lead", "Past"] as const;

export const clientFormSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 character requied"),
  companyName: z.string().min(1, "Company name is required"),
  contactEmail: z.email("Enter a valid email"),
  clientStatus: z.enum(CLIENT_STATUS),
});

export type clientFormData = z.infer<typeof clientFormSchema>;
