# Campaign Intelligence System - Arquitectura MVP

## 1. Capas

- **Frontend (Next.js + Tailwind):** dashboard interno con carga de PDFs, estado y ficha estratégica.
- **Backend (Next.js Route Handlers):** endpoints para ingestión de PDF, extracción y orquestación de análisis.
- **Datos (Supabase + PostgreSQL):** almacenamiento relacional de documentos, texto extraído y resultados.
- **IA (OpenAI API):** generación estructurada de insights estratégicos a partir del texto extraído.

## 2. Flujo del MVP

1. Usuario sube informe PDF desde dashboard.
2. Archivo se almacena en Supabase Storage y se crea `campaign_documents`.
3. Servicio de extracción obtiene texto y crea `document_text_extractions`.
4. Servicio de análisis envía texto a OpenAI y guarda `strategic_briefs`.
5. Dashboard consulta tablas y renderiza estado + ficha.

## 3. Endpoints sugeridos (fase inicial)

- `POST /api/documents/upload`
- `POST /api/documents/:id/extract`
- `POST /api/documents/:id/analyze`
- `GET /api/documents`
- `GET /api/documents/:id/brief`

> Nota: endpoints definidos como contrato inicial, aún no implementados.
