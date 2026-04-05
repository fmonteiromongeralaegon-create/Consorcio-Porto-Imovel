import { Router } from "express";
import { db, leadsTable } from "@workspace/db";
import { CreateLeadBody } from "@workspace/api-zod";

const router = Router();

router.post("/", async (req, res) => {
  const parseResult = CreateLeadBody.safeParse(req.body);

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
