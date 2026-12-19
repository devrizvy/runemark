"use client";

/** Fly a small vermilion token from the clicked element to the combo
 *  summary (desktop bar or mobile bottom bar), then pop the total. */
export function flyToCombo(source: Element | null): void {
  if (!source || typeof document === "undefined") return;
  const mobile = !window.matchMedia("(min-width: 1024px)").matches;
  const target = document.getElementById(
    mobile ? "combo-mobile-total" : "combo-bar-total",
  );
  if (!target) return;

  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = 10;
  const dot = document.createElement("span");
  dot.setAttribute("aria-hidden", "true");
  dot.style.cssText = `position:fixed;left:${from.left + from.width / 2 - size / 2}px;top:${from.top + from.height / 2 - size / 2}px;width:${size}px;height:${size}px;background:#FF5722;z-index:60;pointer-events:none;`;
  document.body.appendChild(dot);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);

  const anim = dot.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      {
        transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 40}px) scale(0.9)`,
        opacity: 1,
        offset: 0.55,
      },
      {
        transform: `translate(${dx}px, ${dy}px) scale(0.5)`,
        opacity: 0.9,
      },
    ],
    { duration: 520, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
  );
  anim.onfinish = () => {
    dot.remove();
    target.animate(
      [
        { scale: "1" },
        { scale: "1.18" },
        { scale: "1" },
      ],
      { duration: 280, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
    );
  };
}
