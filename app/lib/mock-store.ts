"use client";

export interface Campaign {
  id: string;
  name: string;
  client: string;
  objective: string;
  createdAt: string;
}

export interface ReportBrief {
  executiveSummary: string;
  keyFindings: string[];
  risks: string[];
  opportunities: string[];
  recommendations: string[];
  criticalQuestions: string[];
}

export interface Report {
  id: string;
  campaignId: string;
  title: string;
  rawText: string;
  createdAt: string;
  brief: ReportBrief;
}

const CAMPAIGNS_KEY = "cis_campaigns";
const REPORTS_KEY = "cis_reports";

const uid = () => crypto.randomUUID();

export function getCampaigns(): Campaign[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(CAMPAIGNS_KEY) ?? "[]");
}

export function saveCampaign(payload: Omit<Campaign, "id" | "createdAt">): Campaign {
  const campaigns = getCampaigns();
  const newCampaign: Campaign = { id: uid(), createdAt: new Date().toISOString(), ...payload };
  localStorage.setItem(CAMPAIGNS_KEY, JSON.stringify([newCampaign, ...campaigns]));
  return newCampaign;
}

export function getReports(): Report[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(REPORTS_KEY) ?? "[]");
}

export function getReportById(id: string): Report | undefined {
  return getReports().find((r) => r.id === id);
}

function makeBrief(text: string): ReportBrief {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const first = lines.slice(0, 3).join(" ");
  const chunks = lines.slice(0, 12);
  const pick = (start: number) => chunks.slice(start, start + 3);
  return {
    executiveSummary: first || "Sin contenido suficiente para resumen.",
    keyFindings: pick(0).length ? pick(0) : ["Definir hallazgos clave manualmente."],
    risks: pick(3).length ? pick(3) : ["No se detectaron riesgos en el texto ingresado."],
    opportunities: pick(6).length ? pick(6) : ["No se detectaron oportunidades en el texto ingresado."],
    recommendations: pick(9).length ? pick(9) : ["Agregar recomendaciones estratégicas manualmente."],
    criticalQuestions: [
      "¿Qué audiencia prioritaria debe abordarse primero?",
      "¿Qué mensaje tiene mayor respaldo en evidencia?",
      "¿Qué escenarios reputacionales requieren plan de contingencia?"
    ]
  };
}

export function saveReport(payload: Omit<Report, "id" | "createdAt" | "brief">): Report {
  const reports = getReports();
  const newReport: Report = {
    id: uid(),
    createdAt: new Date().toISOString(),
    ...payload,
    brief: makeBrief(payload.rawText)
  };
  localStorage.setItem(REPORTS_KEY, JSON.stringify([newReport, ...reports]));
  return newReport;
}
