/** The red star after the label of a required field; the control itself says so with `aria-required`. */
export function RequiredMark() {
    return (
        <span aria-hidden="true" className="text-destructive">
            *
        </span>
    );
}
