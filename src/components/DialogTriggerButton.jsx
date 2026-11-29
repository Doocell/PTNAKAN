"use client";

export function DialogTriggerButton({
  dialogId,
  commodity,
  className = "",
  ariaLabel,
  children
}) {
  function handleClick(event) {
    window.dispatchEvent(
      new CustomEvent("nakan:open-dialog", {
        detail: {
          dialogId,
          commodity: commodity || null,
          trigger: event.currentTarget
        }
      })
    );
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}
