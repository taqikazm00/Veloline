type Point = { title: string; body: string };

export function PointGrid({
  items,
  className = "mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3",
}: {
  items: Point[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.title} className="reveal border-t-2 border-teal/60 pt-5">
          <h3 className="text-h3">{item.title}</h3>
          <p className="mt-2 text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
