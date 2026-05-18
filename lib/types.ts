export type AnalysisStatus = "uploaded" | "extracted" | "analyzed" | "error";

export interface CampaignDocument {
  id: string;
  agency_id: string;
  title: string;
  source_filename: string;
  storage_path: string;
  mime_type: "application/pdf";
  uploaded_by: string;
  uploaded_at: string;
  status: AnalysisStatus;
}

export interface DocumentTextExtraction {
  id: string;
  document_id: string;
  extracted_text: string;
  page_count: number | null;
  extractor_version: string;
  created_at: string;
}

export interface StrategicBrief {
  id: string;
  document_id: string;
  model: string;
  summary_executive: string;
  key_findings: string[];
  reputational_risks: string[];
  narrative_opportunities: string[];
  communication_recommendations: string[];
  critical_questions: string[];
  created_at: string;
}
