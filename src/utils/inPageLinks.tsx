function hashTarget(element) {
  const href = element.getAttribute("href");
  if (!href?.startsWith("#") || href === "#") return null;
  return document.getElementById(href.slice(1));
}

export function onInPageLinkKeyDown(event) {
  if (event.key !== " " && event.key !== "Spacebar") return;
  if (!hashTarget(event.currentTarget)) return;
  event.preventDefault();
  event.currentTarget.click();
}

export function onInPageLinkClick(event) {
  const target = hashTarget(event.currentTarget);
  if (!target) return;
  window.setTimeout(() => {
    target.focus({ preventScroll: true });
  }, 0);
}
