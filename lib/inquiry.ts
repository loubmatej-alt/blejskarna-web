import { z } from "zod";

const phoneRegex = /^(?:\+420)?\s?\d{3}\s?\d{3}\s?\d{3}$/;

export const inquirySchema = z.object({
  name: z.string().trim().min(3, "Uveďte prosím jméno a příjmení."),
  phone: z.string().trim().regex(phoneRegex, "Zadejte platné české telefonní číslo."),
  email: z.email("Zadejte platnou e-mailovou adresu."),
  service: z.string().min(1, "Vyberte požadovanou službu."),
  vehicle: z.string().trim().min(2, "Uveďte značku a model vozidla."),
  vehicleSize: z.string().optional(),
  dirtLevel: z.string().optional(),
  handoverDate: z.string().min(1, "Vyberte datum předání."),
  handoverWindow: z.string().min(1, "Vyberte časové okno předání."),
  pickupDate: z.string().min(1, "Vyberte datum vyzvednutí."),
  pickupTime: z.string().min(1, "Vyberte nejzazší čas vyzvednutí."),
  petHair: z.boolean().optional(),
  note: z.string().max(1500, "Poznámka může mít nejvýše 1 500 znaků.").optional(),
  privacy: z.boolean().refine(Boolean, "Potvrďte prosím, že jste se seznámili se zásadami ochrany osobních údajů."),
  marketing: z.boolean().optional(),
  website: z.string().max(0).optional(),
}).superRefine((data, ctx) => {
  if (data.pickupDate < data.handoverDate) {
    ctx.addIssue({ code: "custom", path: ["pickupDate"], message: "Vyzvednutí nemůže být před předáním vozu." });
  }
  if (data.pickupDate === data.handoverDate && data.handoverWindow !== "dle individuální domluvy" && data.pickupTime !== "dle individuální domluvy") {
    const start = Number.parseInt(data.handoverWindow.split(":")[0], 10);
    const pickup = Number.parseInt(data.pickupTime.split(":")[0], 10);
    if (pickup <= start) ctx.addIssue({ code: "custom", path: ["pickupTime"], message: "Při vyzvednutí ve stejný den zvolte pozdější čas." });
  }
});

export type InquiryData = z.infer<typeof inquirySchema>;
