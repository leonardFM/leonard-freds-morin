const stageColors = ["#34d399", "#22d3ee", "#a78bfa", "#f59e0b", "#f87171"];

type Stage = {
  label: string;
  sub: string;
};

export default function ProjectDiagram({ stages }: { stages: Stage[] }) {
  return (
    <div className="sm:overflow-x-auto">
      <div className="flex flex-col gap-3 sm:min-w-max sm:flex-row sm:items-center sm:gap-2 sm:pb-1">
        {stages.map((stage, i) => (
          <div
            key={`${stage.label}-${i}`}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2"
          >
            <div className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] px-3 py-2 sm:flex-none">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: stageColors[i % stageColors.length] }}
                />
                <span className="font-mono text-[12px] font-semibold text-[var(--text)]">
                  {stage.label}
                </span>
              </div>
              <div className="mt-1 pl-3.5 font-mono text-[11px] text-[var(--text-tertiary)]">
                {stage.sub}
              </div>
            </div>
            {i < stages.length - 1 && (
              <span className="rotate-90 self-center font-mono text-[13px] text-[var(--accent)] sm:rotate-0">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}