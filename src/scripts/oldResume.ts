// Easter egg: a hidden "2016" bead at the very end of the career timeline
// opens a native <dialog> with the résumé that landed the first internship.
//
// <dialog>.showModal() gives Esc-to-close, a focus trap and the top layer for
// free; this only wires the open/close buttons and the backdrop click. The
// image inside uses loading="lazy", and a closed dialog is not rendered, so
// the 2016 résumé is only fetched when someone actually opens it.

/** Wires the dialog to its trigger; returns a function that removes it. */
export function setupOldResume(trigger: HTMLElement, dialog: HTMLDialogElement): () => void {
  const closeButton = dialog.querySelector<HTMLElement>("[data-old-resume-close]");

  const open = () => {
    if (!dialog.open) dialog.showModal();
  };
  const close = () => dialog.close();

  // A click whose target is the <dialog> itself landed on the backdrop: the
  // visible panel is an inner element that fills the dialog box.
  const onDialogClick = (event: MouseEvent) => {
    if (event.target === dialog) close();
  };

  trigger.addEventListener("click", open);
  closeButton?.addEventListener("click", close);
  dialog.addEventListener("click", onDialogClick);

  return () => {
    trigger.removeEventListener("click", open);
    closeButton?.removeEventListener("click", close);
    dialog.removeEventListener("click", onDialogClick);
  };
}
