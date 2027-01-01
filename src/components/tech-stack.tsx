import { useState, type PointerEvent } from "react";

type Group = { title: string; items: string[][] };
type Project = { name: string; stack: string[] };

export function TechStack({
  groups,
  projects,
}: {
  groups: Group[];
  projects: Project[];
}) {
  const all = groups.flatMap((group) =>
    group.items.map(([name = "", icon = ""]) => ({
      name,
      icon,
      group: group.title,
    })),
  );
  const [filter, setFilter] = useState("Todas");
  const [selected, setSelected] = useState("React");
  // projectos cuja lista "stack" inclui a tecnologia (HTML5 conta como HTML)
  const usedIn = (name: string) =>
    projects
      .filter((project) => project.stack.includes(name.replace(/\d$/, "")))
      .map((project) => project.name);
  const current = all.find((item) => item.name === selected);
  const glow = (event: PointerEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--x",
      `${event.clientX - box.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--y",
      `${event.clientY - box.top}px`,
    );
  };
  return (
    <div className="stack reveal">
      <div className="stack-filters">
        {["Todas", ...groups.map((group) => group.title)].map((title) => (
          <button
            key={title}
            aria-pressed={filter === title}
            onClick={() => {
              setFilter(title);
              const first = all.find(
                (item) => title === "Todas" || item.group === title,
              );
              if (first) setSelected(first.name);
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="stack-grid">
        {all
          .filter((item) => filter === "Todas" || item.group === filter)
          .map((item, index) => (
            <button
              key={`${filter}-${item.name}`}
              className="stack-card"
              style={{ animationDelay: `${index * 50}ms` }}
              aria-pressed={selected === item.name}
              onClick={() => setSelected(item.name)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setSelected(item.name);
              }}
              onPointerMove={glow}
            >
              <img
                loading="lazy"
                src={`/icons/${item.icon}.svg`}
                alt=""
                className={item.icon === "github" ? "invert" : ""}
              />
              <span>{item.name}</span>
            </button>
          ))}
      </div>
      {current && (
        <div className="stack-detail" aria-live="polite">
          <strong>{current.name}</strong>
          <span>{current.group}</span>
          <p>
            {usedIn(current.name).length ? (
              <>
                Usado em:{" "}
                {usedIn(current.name).map((name) => (
                  <a key={name} href="#projectos">
                    {name}
                  </a>
                ))}
              </>
            ) : (
              "Faz parte das ferramentas com que trabalho."
            )}
          </p>
        </div>
      )}
    </div>
  );
}
