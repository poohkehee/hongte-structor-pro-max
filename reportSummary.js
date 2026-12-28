export function buildReportSummary({ projectName, unitSystem, dateStr, decimals, selfWeightOn, reactions, maxV, maxM, maxDelta, locale, i18n }) {
  const fmt = (n) => Math.abs(n).toFixed(decimals);
  const mom = (mz) => {
    if (Math.abs(mz) < 1e-6) return `0.${"0".repeat(decimals)}`;
    return mz < 0
      ? (locale === "buddy" ? i18n.momentCW(fmt(mz)) : `CW ${fmt(mz)}`)
      : (locale === "buddy" ? i18n.momentCCW(fmt(mz)) : `CCW ${fmt(mz)}`);
  };
  return [
    "Hongte Structor Pro max - Report Summary",
    `Project: ${projectName} | Units: ${unitSystem} | Date: ${dateStr} | DL Self-Wt: ${selfWeightOn ? "ON" : "OFF"}`,
    ...reactions.map((r) => `Support ${r.nodeId}: Rx=${r.rx.toFixed(decimals)}, Ry=${r.ry.toFixed(decimals)}, Mz=${mom(r.mz)}`),
    `Max |V|: ${fmt(maxV)} | Max |M|: ${fmt(maxM)} | Max |Δ|: ${Math.abs(maxDelta).toFixed(decimals + 2)}`
  ].join("\n");
}
