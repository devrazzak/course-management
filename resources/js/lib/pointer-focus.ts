/** Items that take focus to show which one the pointer is on. */
const highlighted = '[role^="menuitem"], [role="option"], [role="tab"]';

/**
 * After a menu or dialog is used with the mouse, the script puts focus back on its button, and the browser may draw
 * the keyboard focus ring there. This drops that focus. Keyboard users keep the ring.
 */
export function hidePointerFocusRing() {
    let usedPointer = false;

    document.addEventListener('pointerdown', () => (usedPointer = true), true);
    document.addEventListener('keydown', () => (usedPointer = false), true);

    document.addEventListener('focusin', ({ target }) => {
        if (!(target instanceof HTMLElement) || !target.matches('button, a[href]') || target.matches(highlighted)) {
            return;
        }

        // The focus is still moving, so wait until the component is done with it
        requestAnimationFrame(() => {
            if (usedPointer && target === document.activeElement && target.matches(':focus-visible')) {
                const dialog = target.closest<HTMLElement>('[role="dialog"], [role="alertdialog"]');

                // Focus stays inside an open dialog
                if (dialog) {
                    dialog.focus({ preventScroll: true });
                } else {
                    target.blur();
                }
            }
        });
    });
}
