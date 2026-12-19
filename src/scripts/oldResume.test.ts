import { setupOldResume } from "./oldResume";

// jsdom has no modal <dialog> behaviour: stub showModal/close so they toggle
// the `open` attribute like a browser would.
function setup() {
  document.body.innerHTML = `
    <button data-trigger>2016</button>
    <dialog>
      <div data-panel>
        <button data-old-resume-close>x</button>
      </div>
    </dialog>`;
  const trigger = document.querySelector<HTMLElement>("[data-trigger]")!;
  const dialog = document.querySelector("dialog")!;
  const showModal = vi.fn(() => dialog.setAttribute("open", ""));
  const close = vi.fn(() => dialog.removeAttribute("open"));
  Object.assign(dialog, { showModal, close });
  const teardown = setupOldResume(trigger, dialog);
  return { trigger, dialog, showModal, close, teardown };
}

describe("setupOldResume", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("opens the dialog as a modal from the trigger", () => {
    const { trigger, dialog, showModal } = setup();
    trigger.click();
    expect(showModal).toHaveBeenCalledOnce();
    expect(dialog.open).toBe(true);
  });

  it("does not call showModal twice when it is already open", () => {
    const { trigger, showModal } = setup();
    trigger.click();
    trigger.click();
    expect(showModal).toHaveBeenCalledOnce();
  });

  it("closes from the close button", () => {
    const { trigger, dialog } = setup();
    trigger.click();
    dialog.querySelector<HTMLElement>("[data-old-resume-close]")!.click();
    expect(dialog.open).toBe(false);
  });

  it("closes on a backdrop click, but not on a click inside the panel", () => {
    const { trigger, dialog, close } = setup();
    trigger.click();

    dialog.querySelector<HTMLElement>("[data-panel]")!.click();
    expect(close).not.toHaveBeenCalled();

    dialog.click();
    expect(close).toHaveBeenCalledOnce();
  });

  it("removes every listener on teardown", () => {
    const { trigger, showModal, teardown } = setup();
    teardown();
    trigger.click();
    expect(showModal).not.toHaveBeenCalled();
  });
});
