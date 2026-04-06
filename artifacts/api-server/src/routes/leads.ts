import { Router } from "express";
import { db, leadsTable } from "@workspace/db";
import { z } from "zod";
import { getUncachableGoogleSheetClient } from "../lib/googleSheets.js";

const router = Router();

const SPREADSHEET_ID = "1NjQVQzDSTvSoAITxAXdGFw5PTVsBgFjCIzReLvXzCd0";

// Accepts both predefined enum values and free-text custom credit values
const LeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  whatsapp: z.string().min(10).max(20),
  creditValue: z.string().min(1),
});

// Cache the first sheet title so we only fetch it once per process
let cachedSheetTitle: string | null = null;

async function getFirstSheetTitle(sheets: any): Promise<string> {
  if (cachedSheetTitle) return cachedSheetTitle;
  const meta = await sheets.spreadsheets.get({
    spreadsheetId: SPREADSHEET_ID,
    fields: "sheets.properties.title",
  });
  cachedSheetTitle = meta.data.sheets?.[0]?.properties?.title ?? "Sheet1";
  return cachedSheetTitle;
}

async function appendLeadToSheet(lead: {
  id: number;
  name: string;
  email: string;
  whatsapp: string;
  creditValue: string;
  createdAt: Date;
}) {
  try {
    const sheets = await getUncachableGoogleSheetClient();
    const title = await getFirstSheetTitle(sheets);

    // Write header row if the sheet is empty
    const existing = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${title}!A1`,
    });

    const firstCell = existing.data.values?.[0]?.[0];
    if (!firstCell) {
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: `${title}!A1`,
        valueInputOption: "RAW",
        requestBody: {
          values: [["ID", "Nome", "E-mail", "WhatsApp", "Valor do Crédito", "Data"]],
        },
      });
    }

    const formattedDate = new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
      timeZone: "America/Sao_Paulo",
    }).format(new Date(lead.createdAt));

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${title}!A:F`,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [[lead.id, lead.name, lead.email, lead.whatsapp, lead.creditValue, formattedDate]],
      },
    });

    console.log(`Lead ${lead.id} appended to Google Sheets (tab: "${title}")`);
  } catch (err) {
    // Log but don't fail the request — lead is already saved in the DB
    console.error("Failed to append lead to Google Sheets:", err);
  }
}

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

    // Append to Google Sheets asynchronously (non-blocking)
    appendLeadToSheet(lead);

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
