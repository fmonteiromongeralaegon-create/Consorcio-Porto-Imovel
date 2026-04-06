import { Router } from "express";
import { db, leadsTable } from "@workspace/db";
import { z } from "zod";

const router = Router();

// Accepts both predefined enum values and free-text custom credit values
const LeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  whatsapp: z.string().min(10).max(20),
  creditValue: z.string().min(1),
});

router.post("/", async (req, res) => {
  const parseResult = LeadSchema.safeParse(req.body);

  if (!parseResult.success) {
    res.status(400).json({
      error: "Dados inválidos",
      details: parseResult.error.message,
    });
    return;
  }

  const { name, email, whatsapp, creditValue } = parseResult.data;

  try {
    const [lead] = await db
      .insert(leadsTable)
      .values({
        name,
        email,
        whatsapp,
        creditValue,
        source: "landing_page",
      })
      .returning();

    req.log.info({ leadId: lead.id }, "Lead captured");

    res.status(201).json({
      id: lead.id,
      name: lead.name,
      email: lead.email,
      whatsapp: lead.whatsapp,
      creditValue: lead.creditValue,
      createdAt: lead.createdAt,
      message:
        "Obrigado! Nossa equipe entrará em contato em breve pelo WhatsApp.",
    });
  } catch (err) {
    req.log.error({ err }, "Error creating lead");
    res.status(500).json({
      error: "Erro interno",
      details: "Não foi possível processar sua solicitação. Tente novamente.",
    });
  }
});

export default router;
