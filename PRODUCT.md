# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** AI/ML engineering hiring managers, research engineers, evaluation/inference leads, and physical-AI/robotics teams evaluating Priyansh Kansara for **part-time remote roles now** and **Summer 2027 internships**.
- **Secondary:** D2C brands visiting the intentionally separate `/services` route to evaluate WhatsApp automation pilots.

## Product Purpose

`https://dawnofgenx.github.io` is an evidence-first engineering portfolio that demonstrates technical rigor through live paired statistical benchmarks, published PyPI packages, C++20/ONNX Runtime and LIBERO/SmolVLA precision tooling, two role-tailored 1-page PDF resumes (`AI Eval` and `Physical AI & C++`), and curated upstream open-source pull requests. Success means a technical reviewer can verify real benchmark numbers, inspect source repositories and PRs, and open the right resume PDF or send an email within 60 seconds.

## Positioning

A connected four-repository paired-evaluation suite (`quant-regress v2.1.0`, `mcp-chaos v0.1.0`, `quant-regress-ort`, `libero-vla-quant-suite`) sharing one paired-artifact contract with exact McNemar and bootstrap statistical tests and disclosed hardware (`RTX 5090 Laptop 24 GB`, `Colab Tesla T4`), paired with maintainer-merged upstream bug fixes across core Python, Rust, and visualization libraries — without vanity lines-of-code counts or PR-count bloat.

## Operating Context

Astro 7 static site built via GitHub Actions (`.github/workflows/pages.yml`, Node 22) and deployed to GitHub Pages. Linked directly from both tailored resumes, the GitHub profile README (`DawnofGenX/DawnofGenX`), and LinkedIn. Reviewed on desktop and mobile viewports across both light and dark OS color schemes.

## Capabilities and Constraints

- Static HTML/CSS with self-hosted WOFF2 variable fonts (`public/fonts/`); zero client-side JavaScript required on `/`.
- Serves `/priyansh-kansara-resume.pdf` (AI Eval) and `/priyansh-kansara-resume-physical-ai.pdf` (Physical AI & C++).
- Keep `/services`, `/privacy`, `public/pqc-audit/`, root `index.html`, and `demo.html` isolated from the `/` engineering portfolio.
- Never fabricate metrics, sample sizes, or hardware specs; in particular, the `ACSE` internship remains strictly factual with no invented numbers.
- Always preserve exact hardware attribution (`RTX 5090 Laptop 24 GB` for local runs, `Colab Tesla T4` for Colab runs) and paired sample sizes (`n=...`).

## Brand Commitments

- Personal engineering identity: **Priyansh Kansara** (`DawnofGenX`).
- Voice: direct, technical, evidence-first, restrained; no hype adjectives, marketing filler, or vanity counts.

## Evidence on Hand

- Repository content & layout: `src/data/projects.ts`, `src/pages/index.astro`, `public/fonts/*.woff2`.
- Tailored resumes: `public/priyansh-kansara-resume.pdf` (AI Eval) and `public/priyansh-kansara-resume-physical-ai.pdf` (Physical AI & C++).
- Linked public releases & reports: PyPI (`quant-regress 2.1.0`, `mcp-chaos 0.1.0`, `citesure 0.2.3`), GitHub repos (`quant-regress`, `mcp-chaos`, `quant-regress-ort`, `libero-vla-quant-suite`, `citesure`, `vishwas`, `uartscope`), benchmark reports (`bfcl-v4-qwen3-4b`, `qwen3-4b-mcp-chaos`, `libero-vla-quant-suite/docs/report.md`), and curated merged/open upstream PRs.
- **Explicit absences (do not fabricate):** no client testimonials, no invented `ACSE` internship metrics, and no fabricated closed-loop LIBERO rollout success rates until measured and published.

## Product Principles

- **Paired evidence over claims:** Every quantitative comparison links to reproducible artifacts, exact hardware, and statistical tests.
- **Honest failure disclosure:** Surface real failure modes (one-way abstention collapse, `drop_after_exec` double-writes, CUDA `Memcpy` fallbacks, gripper flips) rather than cherry-picked averages.
- **Two-track clarity:** Keep `AI Eval` and `Physical AI & C++` paths immediately scannable with zero clutter.
- **Strict surface isolation:** Separate the public engineering portfolio (`/`) from client-facing services (`/services`) and legacy/audit routes.

## Accessibility & Inclusion

- WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large text) across both light and dark `prefers-color-scheme` themes.
- Full keyboard navigation with a visible `.skip-link` and `:focus-visible` outlines.
- Respects `prefers-reduced-motion` globally.
- Semantic HTML landmarks and lists (`header`, `main`, `section`, `footer`, `dl`/`ol`/`ul`).
- Minimum `44px` interactive height on primary hero and contact links.
