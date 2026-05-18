const models = [
  {
    name: "campaign_documents",
    purpose: "Metadatos del PDF subido.",
    fields: "id, title, source_filename, storage_path, status, uploaded_at"
  },
  {
    name: "document_text_extractions",
    purpose: "Texto extraído del PDF por documento.",
    fields: "document_id, extracted_text, page_count, extractor_version"
  },
  {
    name: "strategic_briefs",
    purpose: "Resultado de análisis estratégico con OpenAI.",
    fields:
      "document_id, summary_executive, key_findings[], reputational_risks[], communication_recommendations[]"
  }
];

export function DataModelTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-500">
            <th className="px-3 py-2 font-medium">Tabla</th>
            <th className="px-3 py-2 font-medium">Propósito</th>
            <th className="px-3 py-2 font-medium">Campos clave</th>
          </tr>
        </thead>
        <tbody>
          {models.map((model) => (
            <tr key={model.name} className="border-b border-slate-100 align-top">
              <td className="px-3 py-2 font-mono text-xs text-brand-700">{model.name}</td>
              <td className="px-3 py-2 text-slate-700">{model.purpose}</td>
              <td className="px-3 py-2 text-slate-600">{model.fields}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
