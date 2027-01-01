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
import { SpinnerIcon } from "@/components/ui/icons";
import {
  ADMIN_COLOUR_CODE_MAX,
  ADMIN_COLOUR_HEX_PRESETS,
  ADMIN_COLOUR_NAME_MAX,
  ADMIN_COLOUR_TAG_FAMILY,
  LIBRARY_FINISHES,
} from "@/constants";
import { useOptionLists } from "@/hooks";
import { ColourSwatchPreview } from "./ColourSwatchPreview";
import type { AdminColourErrors, AdminColourForm } from "@/types";
import { TAG_FAMILY_CLASSES, toggleListValue } from "@/utils";

export interface ColourFormModalProps {
  isEdit: boolean;
  form: AdminColourForm;
  errors: AdminColourErrors;
  // The server's message when it refused the colour.
  saveError?: string;
  isSaving: boolean;
  onChange: (changes: Partial<AdminColourForm>) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onClose: () => void;
}

const chipBaseClassName =
  "h-9 cursor-pointer rounded-lg px-3.5 text-body-sm font-semibold focus-visible:shadow-ring focus-visible:outline-none";
const chipOffClassName =
  "bg-surface text-ink-soft shadow-[inset_0_0_0_1.5px_var(--color-field)] hover:bg-linen";
const chipOnClassName =
  "bg-brand-50 text-brand-800 shadow-[inset_0_0_0_2px_var(--color-brand-600)]";
const errorClassName = "text-[13px] leading-[18px] font-medium text-error";

export const ColourFormModal = ({
  isEdit,
  form,
  errors,
  saveError,
  isSaving,
  onChange,
  onSubmit,
  onClose,
}: ColourFormModalProps) => {
  const { brands, families, categories, isError, retry } = useOptionLists();

  return (
    <Modal
      titleId="colour-form-title"
      onClose={onClose}
      onSubmit={onSubmit}
      widthClassName="max-w-[820px]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2
            id="colour-form-title"
            className="font-display text-[28px] leading-[34px]"
          >
            {isEdit ? "Edit colour" : "Add colour"}
          </h2>
          <span className="text-body-sm text-ink-soft">
            Colour details people will see in the library.
          </span>
        </div>
        <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
          <X />
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_240px]">
        <div className="flex flex-col gap-[18px]">
          <TextField
            id="colour-name"
            label="Colour name"
            placeholder="e.g. Sage Mist"
            value={form.name}
            maxLength={ADMIN_COLOUR_NAME_MAX}
            error={errors.name}
            onChange={(event) => onChange({ name: event.target.value })}
          />

          <div className="flex flex-col gap-3">
            <TextField
              id="colour-hex"
              label="HEX colour"
              maxLength={7}
              value={form.hex}
              error={errors.hex}
              className="font-mono"
              onChange={(event) =>
                onChange({ hex: event.target.value.toUpperCase() })
              }
              endAdornment={
                <input
                  type="color"
                  aria-label="Open colour picker"
                  value={errors.hex ? "#FFFFFF" : form.hex}
                  onChange={(event) =>
                    onChange({ hex: event.target.value.toUpperCase() })
                  }
                  className="size-7 flex-none cursor-pointer rounded-md border-0 bg-transparent p-0"
                />
              }
            />
            <div className="flex flex-wrap gap-2">
              {ADMIN_COLOUR_HEX_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Use ${hex}`}
                  aria-pressed={form.hex.toUpperCase() === hex}
                  onClick={() => onChange({ hex })}
                  style={{ backgroundColor: hex }}
                  className={`size-9 cursor-pointer rounded-full ring-1 ring-black/15 focus-visible:shadow-ring focus-visible:outline-none ${
                    form.hex.toUpperCase() === hex
                      ? "outline-2 outline-offset-2 outline-brand-600"
                      : ""
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id="colour-code"
              label="Brand code"
              placeholder="SW 6204"
              value={form.code}
              maxLength={ADMIN_COLOUR_CODE_MAX}
              error={errors.code}
              className="font-mono"
              onChange={(event) => onChange({ code: event.target.value })}
            />
            <div className="flex flex-col gap-1.5">
              <span className="text-body-sm font-semibold">Status</span>
              <Switch
                checked={form.status === "Active"}
                onChange={(event) =>
                  onChange({
                    status: event.target.checked ? "Active" : "Draft",
                  })
                }
              >
                {form.status}
              </Switch>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-body-sm font-semibold">Brand</span>
            <div className="flex flex-wrap gap-2">
              {brands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  aria-pressed={form.brand === brand}
                  onClick={() => onChange({ brand })}
                  className={`${chipBaseClassName} ${
                    form.brand === brand
                      ? `${TAG_FAMILY_CLASSES.oat.tile} shadow-[inset_0_0_0_2px_var(--color-oat-strip)]`
                      : chipOffClassName
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
            {errors.brand && (
              <span role="alert" className={errorClassName}>
                {errors.brand}
              </span>
            )}
          </div>

          <div
            role="group"
            aria-labelledby="colour-family-label"
            className="flex flex-col gap-2"
          >
            <span
              id="colour-family-label"
              className="text-body-sm font-semibold"
            >
              Colour family
            </span>
            <div className="flex flex-wrap gap-2">
              {families.map(({ name: family, dotHex }) => (
                <button
                  key={family}
                  type="button"
                  aria-pressed={form.family === family}
                  onClick={() => onChange({ family })}
                  className={`${chipBaseClassName} inline-flex items-center gap-2 ${
                    form.family === family ? chipOnClassName : chipOffClassName
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: dotHex }}
                    className="size-3 rounded-full ring-1 ring-black/15"
                  />
                  {family}
                </button>
              ))}
            </div>
            {errors.family && (
              <span role="alert" className={errorClassName}>
                {errors.family}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-body-sm font-semibold">Finishes</span>
            <div className="flex flex-wrap gap-2">
              {LIBRARY_FINISHES.map((finish) => {
                const isOn = form.finishes.includes(finish);

                return (
                  <button
                    key={finish}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() =>
                      onChange({
                        finishes: toggleListValue(form.finishes, finish),
                      })
                    }
                    className={`${chipBaseClassName} ${
                      isOn ? chipOnClassName : chipOffClassName
                    }`}
                  >
                    {finish}
                  </button>
                );
              })}
            </div>
            {errors.finishes && (
              <span role="alert" className={errorClassName}>
                {errors.finishes}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-body-sm font-semibold">Category tags</span>
            <div className="flex flex-wrap gap-2">
              {categories.map((tag) => {
                const isOn = form.categories.includes(tag);

                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() =>
                      onChange({
                        categories: toggleListValue(form.categories, tag),
                      })
                    }
                    className={`${chipBaseClassName} ${isOn ? TAG_FAMILY_CLASSES[ADMIN_COLOUR_TAG_FAMILY[tag] ?? "oat"].tile : chipOffClassName}`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ColourSwatchPreview form={form} />
      </div>

      {isError && (
        <AdminLoadError title="We couldn’t load the options" onRetry={retry} />
      )}
      {saveError && (
        <Alert variant="error" title="Colour not saved">
          {saveError}
        </Alert>
      )}
      <div className="flex flex-wrap justify-end gap-2.5">
        <Button variant="outline" disabled={isSaving} onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving && <SpinnerIcon />}
          {isEdit ? "Save changes" : "Add colour"}
        </Button>
      </div>
    </Modal>
  );
};
