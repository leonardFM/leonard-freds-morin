const stageColors = ["#34d399", "#22d3ee", "#a78bfa", "#f59e0b", "#f87171"];

type Stage = {
  label: string;
  sub: string;
};

export default function ProjectDiagram({ stages }: { stages: Stage[] }) {
  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex min-w-max items-center gap-2">
        {stages.map((stage, i) => (
          <div key={`${stage.label}-${i}`} className="flex items-center gap-2">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] px-3 py-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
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
              <span className="font-mono text-[13px] text-[var(--accent)]">→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}