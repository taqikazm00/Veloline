type Step = { title: string; body: string };

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative ml-3 border-l-2 border-line">
      {steps.map((step) => (
        <li key={step.title} className="reveal relative pb-9 pl-8 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute -left-[9px] top-1.5 size-4 rounded-full border-[3px] border-paper bg-teal ring-2 ring-teal/30"
          />
          <h3 className="text-h3">{step.title}</h3>
          <p className="measure mt-2 text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
