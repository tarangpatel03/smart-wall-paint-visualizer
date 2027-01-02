import type { OptionType } from "@shared";

import { OPTION_LIST_LABELS, OPTION_NAME_MAX } from "@/constants";
import { useManageOptions } from "@/hooks";

import { AdminLoadError } from "./AdminLoadError";
import { Alert } from "./Alert";
import { Button } from "./Button";
import { Modal } from "./Modal";
import { OptionRow } from "./OptionRow";
import { Skeleton } from "./Skeleton";
import { TextField } from "./TextField";

export interface ManageOptionsModalProps {
  types: OptionType[];
  onClose: () => void;
}

// Add, rename and delete the entries of the admin's lists.
export const ManageOptionsModal = ({
  types,
  onClose,
}: ManageOptionsModalProps) => {
  const state = useManageOptions(types);

  return (
    <Modal
      titleId="manage-options-title"
      onClose={onClose}
      onSubmit={(event) => void state.saveOption(event)}
    >
      <h2
        id="manage-options-title"
        className="font-display text-[26px] leading-8"
      >
        {types.length > 1 ? "Manage options" : "Manage styles"}
      </h2>

      {types.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {types.map((type) => (
            <Button
              key={type}
              size="sm"
              variant={type === state.type ? "primary" : "outline"}
              aria-pressed={type === state.type}
              onClick={() => state.chooseType(type)}
            >
              {OPTION_LIST_LABELS[type]}
            </Button>
          ))}
        </div>
      )}

      {state.isLoading ? (
        <Skeleton rounded="lg" className="h-40" />
      ) : state.isError ? (
        <AdminLoadError
          title="We couldn’t load the list"
          onRetry={state.retry}
        />
      ) : (
        <>
          {state.options.length === 0 ? (
            <p className="text-body-sm text-ink-muted">Nothing here yet.</p>
          ) : (
            <ul className="max-h-64 flex-none overflow-y-auto">
              {state.options.map((option) => (
                <OptionRow
                  key={option.id}
                  option={option}
                  isAsking={state.removeId === option.id}
                  isBusy={state.isBusy}
                  onEdit={state.openEdit}
                  onAskRemove={state.askRemove}
                  onRemove={state.removeOption}
                  onKeep={state.keep}
                />
              ))}
            </ul>
          )}

          <TextField
            id="option-name"
            label={state.editId ? "Rename" : "New name"}
            maxLength={OPTION_NAME_MAX}
            value={state.form.name}
            error={state.isNameMissing ? "Enter a name." : undefined}
            onChange={(event) => state.updateForm({ name: event.target.value })}
          />
          {state.type === "family" && (
            <label className="flex items-center gap-2.5 text-body-sm font-semibold">
              Dot colour
              <input
                type="color"
                value={state.form.dotHex}
                onChange={(event) =>
                  state.updateForm({ dotHex: event.target.value })
                }
                className="h-9 w-14 cursor-pointer"
              />
            </label>
          )}
        </>
      )}

      {state.error && <Alert variant="error" title={state.error} />}

      <div className="mt-1 flex flex-wrap justify-end gap-2.5">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        {state.editId && (
          <Button variant="outline" onClick={state.cancelEdit}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={state.isBusy}>
          {state.editId ? "Save" : "Add"}
        </Button>
      </div>
    </Modal>
  );
};
