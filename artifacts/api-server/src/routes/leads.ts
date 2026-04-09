import { Router } from "express";
import { db, leadsTable } from "@workspace/db";
import { z } from "zod";
import { getUncachableGoogleSheetClient } from "../lib/googleSheets.js";

const router = Router();

const SPREADSHEET_ID = "1NjQVQzDSTvSoAITxAXdGFw5PTVsBgFjCIzReLvXzCd0";

// ── Kommo CRM Configuration ──────────────────────────────────────────
const KOMMO_BASE_URL = "https://flaviosmonteiros.kommo.com/api/v4";
const KOMMO_TOKEN = process.env.KOMMO_TOKEN ?? "";

// Pipeline & status IDs
const KOMMO_PIPELINE_ID = 4367288;            // Funil de vendas
const KOMMO_STATUS_ID   = 82502735;           // Financiamento

// Contact custom field IDs
const KOMMO_PHONE_FIELD_ID        = 1047098;  // Phone (multitext)
const KOMMO_PHONE_ENUM_MOB        = 611846;   // MOB enum
const KOMMO_EMAIL_FIELD_ID        = 1047100;  // Email (multitext)
const KOMMO_EMAIL_ENUM_PRIV       = 611856;   // PRIV enum
const KOMMO_CREDIT_VALUE_FIELD_ID = 1052451;  // Valor do Crédito (numeric, contact-level)

/**
 * Extract a numeric value from a credit value string.
 * Examples:
 *   "R$ 750.000 a R$ 1.000.000" → 750000
 *   "R$ 150.000 a R$ 300.000"   → 150000
 *   "500000"                     → 500000
 * Falls back to 0 if no number is found.
 */
function parseCreditValueToNumber(creditValue: string): number {
  // Try to grab the first monetary number from the string
  const match = creditValue.replace(/\./g, "").match(/(\d[\d,]*)/);
  if (match) {
    return parseInt(match[1].replace(/,/g, ""), 10) || 0;
  }
  return 0;
}

/**
 * Send lead + contact to Kommo CRM using the "complex lead" endpoint.
 * This creates both the lead and contact in a single API call.
 */
async function sendLeadToKommo(lead: {
  name: string;
  email: string;
  whatsapp: string;
  creditValue: string;
}) {
  if (!KOMMO_TOKEN) {
    console.warn("KOMMO_TOKEN not set – skipping Kommo integration");
    return;
  }

  const creditNumeric = parseCreditValueToNumber(lead.creditValue);

  const payload = [
    {
      name: `Lead Site Consórcio – ${lead.name}`,
      pipeline_id: KOMMO_PIPELINE_ID,
      status_id: KOMMO_STATUS_ID,
      _embedded: {
        tags: [{ name: "Site Consórcio" }],
        contacts: [
          {
            first_name: lead.name,
            custom_fields_values: [
              {
                field_id: KOMMO_PHONE_FIELD_ID,
                values: [{ value: lead.whatsapp, enum_id: KOMMO_PHONE_ENUM_MOB }],
              },
              {
                field_id: KOMMO_EMAIL_FIELD_ID,
                values: [{ value: lead.email, enum_id: KOMMO_EMAIL_ENUM_PRIV }],
              },
              {
                field_id: KOMMO_CREDIT_VALUE_FIELD_ID,
                values: [{ value: creditNumeric }],
              },
            ],
          },
        ],
      },
    },
  ];

  try {
    const response = await fetch(`${KOMMO_BASE_URL}/leads/complex`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${KOMMO_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Kommo API error ${response.status}: ${errorBody}`);
      return;
    }

    const data = await response.json();
    console.log("Lead sent to Kommo successfully:", JSON.stringify(data));
  } catch (err) {
    console.error("Failed to send lead to Kommo:", err);
  }
}

// ── Schema ───────────────────────────────────────────────────────────
// Accepts both predefined enum values and free-text custom credit values
const LeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  whatsapp: z.string().min(10).max(20),
  creditValue: z.string().min(1),
});

// ── Google Sheets helpers ────────────────────────────────────────────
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

// ── Route ────────────────────────────────────────────────────────────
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

    // Send to Kommo CRM asynchronously (non-blocking)
    sendLeadToKommo({ name, email, whatsapp, creditValue });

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
