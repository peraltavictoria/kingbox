import { z } from "zod";

export const idAlumnoSchema = z.object({
  id: z.uuid(),
});
