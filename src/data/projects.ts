export type Project = {
  name: string;
  kind: "PR" | "repo";
  url: string;
  impact: string;
  meta?: string;
  reportUrl?: string;
  reportLabel?: string;
};

/** Four connected repositories sharing one paired-artifact contract into quant-regress v2.1.0. */
export const suiteTools: Project[] = [
  {
    name: "quant-regress",
    kind: "repo",
    meta: "PyPI 2.1.0 · Zero-GPU CI Gate",
    url: "https://github.com/DawnofGenX/quant-regress",
    reportUrl:
      "https://github.com/DawnofGenX/quant-regress/blob/main/docs/benchmarks/bfcl-v4-qwen3-4b/README.md",
    reportLabel: "BFCL v4 report",
    impact:
      "Pure-Python + NumPy paired statistical regression gate (0/1/2 exit codes, GitHub Action, JUnit XML) with BFCL v3/v4 4-bucket adapter and native polarity for mcp-chaos, ORT, and VLA metrics. Measured Qwen3-4B Weight×KV on RTX 5090 Laptop 24 GB: FP8W+FP8KV (8/0, p=0.0078) and W4A16+FP8KV (7/0, p=0.0156) triggered one-way abstention collapse on irrelevance (n=240) with 0.00% syntax breaks.",
  },
  {
    name: "mcp-chaos",
    kind: "repo",
    meta: "PyPI 0.1.0 · Inspect AI Plugin",
    url: "https://github.com/DawnofGenX/mcp-chaos",
    reportUrl:
      "https://github.com/DawnofGenX/mcp-chaos/blob/main/docs/benchmarks/multi-model-n100/README.md",
    reportLabel: "n=100 2-model report",
    impact:
      "Zero-dependency stdio + HTTP JSON-RPC 2.0 fault-injection proxy, stateful ledger benchmark server, and behavioral failure scorer. Live 2-model eval (FP16, vLLM, Colab Tesla T4, n=100 paired cases each): Qwen3-4B dropped 98.0% → 49.0% (−49.0 pts, p=3.18e-13; 24/25 injection leaks incl. 4 unauthorized transfers, 7 double-writes) and Qwen2.5-3B dropped 77.0% → 33.0% (−44.0 pts, p=1.14e-13; 0/25 truncated-read survival).",
  },
  {
    name: "quant-regress-ort",
    kind: "repo",
    meta: "C++20 · ONNX Runtime v1.32.0",
    url: "https://github.com/DawnofGenX/quant-regress-ort",
    impact:
      "Pure C++20/CMake ONNX Runtime inference & paired-precision backend (zero OpenSSL or JSON library deps, FIPS 180-4 SHA-256, fail-fast CUDA EP). On RTX 5090 Laptop 24 GB (n=100): QDQ INT8 ResNet-18 hit 2.67× CPU speedup (8.68 → 3.25 ms, top-1 99%, KL 0.0283) while CUDA EP logged Memcpy fallbacks; 7-DoF policy ran at 0.235 ms CPU QDQ INT8 with 0% gripper flips.",
  },
  {
    name: "libero-vla-quant-suite",
    kind: "repo",
    meta: "Docker · EGL/OSMesa · SmolVLA",
    url: "https://github.com/DawnofGenX/libero-vla-quant-suite",
    reportUrl:
      "https://github.com/DawnofGenX/libero-vla-quant-suite/blob/main/docs/report.md",
    reportLabel: "LIBERO report",
    impact:
      "Closed-loop and observation-aligned LIBERO quantized-VLA precision suite gating 7-DoF SmolVLA trajectories via quant-regress. Closed-loop task_success across 10 libero_spatial tasks (Colab Tesla T4, n=20 paired episodes, n_action_steps=5) fell 85.0% (FP16) → 80.0% (INT8, +34% latency) → 55.0% (NF4, −30.0 pts, p=0.070, 1.53× slower, flat 2,153 MB VRAM); open-loop action_within_eps (RTX 5090 Laptop 24 GB, n=50) dropped 100.0% → 48.0% → 2.0%.",
  },
];

/** Local verification and embedded telemetry tooling. */
export const otherTools: Project[] = [
  {
    name: "CiteSure",
    kind: "repo",
    meta: "PyPI 0.2.3 · MCP Registry",
    url: "https://github.com/DawnofGenX/citesure",
    impact:
      "3-tier local LLM citation verifier (link/status → extraction → opt-in NLI cross-encoder) with first-class \"can't verify\" abstention. Profiled 121 claim-pairs/s FP32 on RTX 5090 Laptop 24 GB; dynamic INT8 lost 19.4 pts (93/108 → 72/108), collapsing entailment 0.9973 → 0.0274.",
  },
  {
    name: "Vishwas",
    kind: "repo",
    meta: "Zero-Cloud · 7 Languages",
    url: "https://github.com/DawnofGenX/vishwas",
    impact:
      "Deterministic CPU-only WhatsApp verification pipeline (URL, APK, document-OCR, deepfake checks behind a prompt-injection guard). Rejected an integration-passing detector scoring 0.54 AUC vs. a pre-committed ≥0.85 held-out bar.",
  },
  {
    name: "UARTScope",
    kind: "repo",
    meta: "v2.3.0 · Embedded Telemetry",
    url: "https://github.com/DawnofGenX/uartscope",
    impact:
      "Open-source Python/FastAPI analyzer with 6 bidirectional protocol decoders (UART/I2C/SPI/CAN from DBC/Modbus), MQTT bridge, session record/replay with golden-baseline diffing, and RF Sentinel wire-v2 34-byte stream reassembly under CI.",
  },
];

/** Curated maintainer-merged upstream bug-fix and feature PRs. */
export const mergedPrs: Project[] = [
  {
    name: "tox-dev/filelock#827",
    kind: "PR",
    url: "https://github.com/tox-dev/filelock/pull/827",
    impact: "Fixes the read-lock schema probe on older SQLite backends.",
  },
  {
    name: "tox-dev/filelock#752",
    kind: "PR",
    url: "https://github.com/tox-dev/filelock/pull/752",
    impact: "Read-write locks now honor instance-level defaults.",
  },
  {
    name: "tox-dev/filelock#751",
    kind: "PR",
    url: "https://github.com/tox-dev/filelock/pull/751",
    impact: "Marker file no longer drops live lock owners.",
  },
  {
    name: "pypa/pipx#2041",
    kind: "PR",
    url: "https://github.com/pypa/pipx/pull/2041",
    impact: "`pipx upgrade` stops misreporting local-path installs as latest.",
  },
  {
    name: "pytest-dev/pytest-cov#765",
    kind: "PR",
    url: "https://github.com/pytest-dev/pytest-cov/pull/765",
    impact: "Coverage config resolves from pytest's rootdir, not cwd.",
  },
  {
    name: "python/importlib_metadata#546",
    kind: "PR",
    url: "https://github.com/python/importlib_metadata/pull/546",
    impact: "Clearer errors for broken Distribution objects.",
  },
  {
    name: "pydantic/pydantic-settings#1009",
    kind: "PR",
    url: "https://github.com/pydantic/pydantic-settings/pull/1009",
    impact: "Bare `typing.Dict` no longer breaks the env settings source.",
  },
  {
    name: "more-itertools/more-itertools#1309",
    kind: "PR",
    url: "https://github.com/more-itertools/more-itertools/pull/1309",
    impact: "`bucket()` honors falsey validators.",
  },
  {
    name: "bokeh/bokeh#15857",
    kind: "PR",
    url: "https://github.com/bokeh/bokeh/pull/15857",
    impact: "Validates bounds of multi-index patch sub-indices.",
  },
  {
    name: "bokeh/bokeh#15614",
    kind: "PR",
    url: "https://github.com/bokeh/bokeh/pull/15614",
    impact: "Extension static root resolves correctly for symlinked installs.",
  },
  {
    name: "bokeh/bokeh#15587",
    kind: "PR",
    url: "https://github.com/bokeh/bokeh/pull/15587",
    impact: "Removes the deprecated bokeh-jinja Sphinx directive.",
  },
  {
    name: "bokeh/bokeh#15568",
    kind: "PR",
    url: "https://github.com/bokeh/bokeh/pull/15568",
    impact: "Test tooling reports exact isort reorder targets.",
  },
  {
    name: "atuinsh/atuin#4879",
    kind: "PR",
    url: "https://github.com/atuinsh/atuin/pull/4879",
    impact: "pty-proxy is skipped when fish is invoked with -c, -C, or a script.",
  },
  {
    name: "sharkdp/fd#2224",
    kind: "PR",
    url: "https://github.com/sharkdp/fd/pull/2224",
    impact: "`--threads` is validated so a channel-capacity overflow panic is impossible.",
  },
  {
    name: "dprint/dprint#1466",
    kind: "PR",
    url: "https://github.com/dprint/dprint/pull/1466",
    impact: "Adds the DPRINT_AUTO_INSTALL environment variable.",
  },
  {
    name: "pyparsing/pyparsing#684",
    kind: "PR",
    url: "https://github.com/pyparsing/pyparsing/pull/684",
    impact: "Fixes QuotedString octal, \\x and \\u escape translation.",
  },
];

/** Selected open evaluation, inference, and robotics PRs. */
export const activePrs: Project[] = [
  {
    name: "ShishirPatil/gorilla#1425",
    kind: "PR",
    url: "https://github.com/ShishirPatil/gorilla/pull/1425",
    impact:
      "Guard bfcl-eval's QwenFCHandler against malformed <tool_call> JSON missing \"arguments\" (4 live reproductions + regression test).",
  },
  {
    name: "microsoft/onnxruntime#34683",
    kind: "PR",
    url: "https://github.com/microsoft/onnxruntime/pull/34683",
    impact:
      "Fix plugin-EP MetaDef ID collisions on virtual_model.onnx and apply ep.context_node_name_prefix.",
  },
  {
    name: "google-deepmind/mujoco#4187",
    kind: "PR",
    url: "https://github.com/google-deepmind/mujoco/pull/4187",
    impact:
      "Avoid fusing static child bodies with geoms into an excluded parent body.",
  },
  {
    name: "LMCache/LMCache#7679",
    kind: "PR",
    url: "https://github.com/LMCache/LMCache/pull/7679",
    impact:
      "Release SHM retrieve locks on miss and skip empty object groups (alongside #7680–#7692).",
  },
];
