// Source of truth: .hermes/evidence.md (probe 2026-11-08, live GitHub API).
// Every entry below is copied verbatim from evidence.md. Nothing invented.

export type Project = {
  name: string;
  kind: "PR" | "repo";
  url: string;
  impact: string;
};

/** External upstream PRs — all re-verified merged (evidence.md §A). */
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
    name: "bokeh/bokeh#15568",
    kind: "PR",
    url: "https://github.com/bokeh/bokeh/pull/15568",
    impact: "Test tooling reports exact isort reorder targets.",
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
    name: "bokeh/bokeh#15857",
    kind: "PR",
    url: "https://github.com/bokeh/bokeh/pull/15857",
    impact: "Validates bounds of multi-index patch sub-indices.",
  },
  {
    name: "pyparsing/pyparsing#684",
    kind: "PR",
    url: "https://github.com/pyparsing/pyparsing/pull/684",
    impact: "Fixes QuotedString octal, \\x and \\u escape translation.",
  },
  {
    name: "VonHoltenCodes/SlowBooks-Pro-2026#1233",
    kind: "PR",
    url: "https://github.com/VonHoltenCodes/SlowBooks-Pro-2026/pull/1233",
    impact: "Release retainage bills are dated the release day, not the PO's date.",
  },
  {
    name: "VonHoltenCodes/SlowBooks-Pro-2026#1232",
    kind: "PR",
    url: "https://github.com/VonHoltenCodes/SlowBooks-Pro-2026/pull/1232",
    impact: "A final pay application releases its retainage in one document.",
  },
];

/** Shipped projects — evidence.md §C top picks. */
export const tools: Project[] = [
  {
    name: "newstack",
    kind: "repo",
    url: "https://github.com/DawnofGenX/newstack",
    impact:
      "Zero-dependency stack scaffolder — every generated starter proven green in CI.",
  },
  {
    name: "uartscope",
    kind: "repo",
    url: "https://github.com/DawnofGenX/uartscope",
    impact:
      "Wireshark for microcontrollers: six bidirectional UART/I2C/SPI/CAN/Modbus decoders, CAN from DBC files, alerts, record/replay with golden-baseline diffing, MQTT bridge (~19.2K LoC, 277 tests).",
  },
  {
    name: "vishwas",
    kind: "repo",
    url: "https://github.com/DawnofGenX/vishwas",
    impact:
      "Zero-cloud CPU-only verification platform — URLs, APKs/malware, document OCR and deepfake checks with deterministic routing and abstention (~47.7K LoC, 668 tests).",
  },
  {
    name: "quant-regress",
    kind: "repo",
    url: "https://github.com/DawnofGenX/quant-regress",
    impact:
      "CI gate that fails a build when quantized-model task accuracy regresses — on Qwen2.5-0.5B-Instruct, int8 arithmetic fell 33.3% → 3.3% while the model still returned valid answers (PyPI 1.3.0).",
  },
  {
    name: "citesure",
    kind: "repo",
    url: "https://github.com/DawnofGenX/citesure",
    impact:
      "Local citation verifier (MCP server + CLI): checks whether sources actually support LLM claims and abstains when it can't; PyPI 0.2.3, Official MCP Registry, Glama.",
  },
];

/** Headline counts, re-verified live 2026-12-18 (search author:DawnofGenX is:pr is:merged → 64 total, 20 upstream incl. 2 directory listings; 18 upstream bug-fix PRs; 37 open upstream PRs). */
export const stats = {
  externalMergedPrs: 18,
  totalMergedPrs: 64,
  openPrs: 37,
};
