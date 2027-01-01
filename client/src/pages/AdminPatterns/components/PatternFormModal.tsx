import type { FormEventHandler } from "react";
import { X } from "lucide-react";

import {
  AdminLoadError,
  Alert,
  Button,
  Modal,
  Switch,
  TextField,
} from "@/components/ui";
import { useOptionLists } from "@/hooks";
import { SpinnerIcon } from "@/components/ui/icons";
import {
  ADMIN_PATTERN_DESCRIPTION_MAX,
  ADMIN_PATTERN_NAME_MAX,
  PATTERN_KIND_LABELS,
  PATTERN_KINDS,
} from "@/constants";
import { PatternImageField } from "./PatternImageField";
import { PatternRepeatPreview } from "./PatternRepeatPreview";
import type { AdminPatternErrors, AdminPatternForm } from "@/types";

export interface PatternFormModalProps {
  isEdit: boolean;
  form: AdminPatternForm;
  errors: AdminPatternErrors;
  // Why the upload or the server refused the pattern.
  saveError?: string;
  isSaving: boolean;
  onChange: (changes: Partial<AdminPatternForm>) => void;
  onPickFile: (file: File | undefined) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onClose: () => void;
}

const chipClassName = (isOn: boolean) =>
  `h-9 cursor-pointer rounded-lg px-3.5 text-body-sm font-semibold focus-visible:shadow-ring focus-visible:outline-none ${
    isOn
      ? "bg-brand-50 text-brand-800 shadow-[inset_0_0_0_2px_var(--color-brand-600)]"
      : "bg-surface text-ink-soft shadow-[inset_0_0_0_1.5px_var(--color-field)] hover:bg-linen"
  }`;

export const PatternFormModal = ({
  isEdit,
  form,
  errors,
  saveError,
  isSaving,
  onChange,
  onPickFile,
  onSubmit,
  onClose,
}: PatternFormModalProps) => {
  const { styles, isError, retry } = useOptionLists();

  return (
    <Modal
      titleId="pattern-form-title"
      onClose={onClose}
      onSubmit={onSubmit}
      widthClassName="max-w-[820px]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2
            id="pattern-form-title"
            className="font-display text-[28px] leading-[34px]"
          >
            {isEdit ? "Edit pattern" : "Add pattern"}
          </h2>
          <span className="text-body-sm text-ink-soft">
            Pattern details people will see in the library.
          </span>
        </div>
        <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
          <X />
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_240px]">
        <div className="flex flex-col gap-[18px]">
          <PatternImageField
            fileName={form.file?.name}
            hasImage={form.previewUrl !== ""}
            error={errors.image}
            disabled={isSaving}
            onPick={onPickFile}
          />
          <TextField
            id="pattern-name"
            label="Pattern name"
            placeholder="e.g. Daisy"
            value={form.name}
            maxLength={ADMIN_PATTERN_NAME_MAX}
            error={errors.name}
            onChange={(event) => onChange({ name: event.target.value })}
          />
          <TextField
            id="pattern-description"
            label="Description"
            placeholder="e.g. A single open daisy."
            value={form.description}
            maxLength={ADMIN_PATTERN_DESCRIPTION_MAX}
            error={errors.description}
            onChange={(event) => onChange({ description: event.target.value })}
          />

          <div role="group" aria-label="Type" className="flex flex-col gap-2">
            <span className="text-body-sm font-semibold">Type</span>
            <div className="flex flex-wrap gap-2">
              {PATTERN_KINDS.map((kind) => (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={form.kind === kind}
                  onClick={() => onChange({ kind })}
                  className={chipClassName(form.kind === kind)}
                >
                  {PATTERN_KIND_LABELS[kind]}
                </button>
              ))}
            </div>
          </div>

          <div role="group" aria-label="Style" className="flex flex-col gap-2">
            <span className="text-body-sm font-semibold">Style</span>
            <div className="flex flex-wrap gap-2">
              {styles.map((style) => (
                <button
                  key={style}
                  type="button"
                  aria-pressed={form.style === style}
                  onClick={() => onChange({ style })}
                  className={chipClassName(form.style === style)}
                >
                  {style}
                </button>
              ))}
            </div>
            {errors.style && (
              <span
                role="alert"
                className="text-[13px] leading-[18px] font-medium text-error"
              >
                {errors.style}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm font-semibold">Status</span>
            <Switch
              checked={form.status === "Active"}
              onChange={(event) =>
                onChange({ status: event.target.checked ? "Active" : "Draft" })
              }
            >
              {form.status}
            </Switch>
          </div>
        </div>

        <PatternRepeatPreview kind={form.kind} url={form.previewUrl} />
      </div>

      {isError && (
        <AdminLoadError title="We couldn’t load the options" onRetry={retry} />
      )}
      {saveError && (
        <Alert variant="error" title="Pattern not saved">
          {saveError}
        </Alert>
      )}
      <div className="flex flex-wrap justify-end gap-2.5">
        <Button variant="outline" disabled={isSaving} onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving && <SpinnerIcon />}
          {isEdit ? "Save changes" : "Add pattern"}
        </Button>
      </div>
    </Modal>
  );
};
