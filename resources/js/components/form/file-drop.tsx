import { Button, cn } from '@rax-ds/ui';
import { useRef, useState, type DragEvent } from 'react';

import { DocumentIcon, UploadIcon } from '@/components/icons';
import { formatFileSize } from '@/lib/file-size';

type FileDropProps = {
    id: string;
    extensions: string[];
    /** Accepted types and size, shown while no file is chosen. */
    limitText: string;
    onFileChange: (file: File | null) => void;
    required?: boolean;
    invalid: boolean;
    describedBy: string;
};

/** A box to drop a file on, or to click to choose one. */
export function FileDrop(props: FileDropProps) {
    const { id, extensions, limitText, onFileChange, required, invalid, describedBy } = props;
    const input = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const change = (next: File | null) => {
        setFile(next);
        onFileChange(next);
    };

    const remove = () => {
        if (input.current) {
            input.current.value = '';
        }

        change(null);
    };

    const drop = (event: DragEvent) => {
        event.preventDefault();
        setIsDragging(false);

        // The server checks the type, as `accept` does not apply to a dropped file
        if (event.dataTransfer.files.length > 0) {
            change(event.dataTransfer.files[0]);
        }
    };

    const dragOver = (event: DragEvent) => {
        event.preventDefault();
        setIsDragging(true);
    };

    const dragLeave = (event: DragEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsDragging(false);
        }
    };

    return (
        <div
            onDragOver={dragOver}
            onDragLeave={dragLeave}
            onDrop={drop}
            className={cn(
                'rounded-lg border-2 border-dashed border-input bg-muted transition-colors focus-within:border-primary hover:border-primary',
                invalid && 'border-destructive',
                isDragging && 'border-primary bg-destructive-subtle',
            )}
        >
            <input
                ref={input}
                id={id}
                type="file"
                className="sr-only"
                accept={extensions.map(extension => `.${extension}`).join(',')}
                aria-required={required}
                aria-invalid={invalid}
                aria-describedby={describedBy}
                onChange={event => change(event.target.files?.[0] ?? null)}
            />
            {file ? (
                <div className="flex items-center gap-3 p-4 text-sm">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-info-subtle text-info-subtle-foreground">
                        <DocumentIcon />
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{file.name}</p>
                        <p className="text-muted-foreground">{formatFileSize(file.size)}</p>
                    </div>
                    <Button variant="surface" size="xs" onClick={remove}>
                        Remove
                    </Button>
                </div>
            ) : (
                <label htmlFor={id} className="flex cursor-pointer flex-col items-center gap-2 px-4 py-6 text-center">
                    <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <UploadIcon />
                    </span>
                    <span className="text-sm font-medium">
                        {isDragging ? (
                            'Drop the file here'
                        ) : (
                            <>
                                Drag a file here or <span className="text-primary underline">choose one</span>
                            </>
                        )}
                    </span>
                    <span className="text-sm text-muted-foreground">{limitText}</span>
                </label>
            )}
        </div>
    );
}
