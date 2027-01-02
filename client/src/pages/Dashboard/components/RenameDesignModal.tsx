import { useState } from "react";
import type { FormEvent } from "react";

import { Button, Modal, TextField } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";

export interface RenameDesignModalProps {
  title: string;
  onSave: (title: string) => void;
  onClose: () => void;
  // Why the server refused the name.
  error?: string;
  isSaving: boolean;
}

export const RenameDesignModal = ({
  title,
  onSave,
  onClose,
  error,
  isSaving,
}: RenameDesignModalProps) => {
  const [value, setValue] = useState(title);
  const [isNameMissing, setIsNameMissing] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (value.trim()) onSave(value);
    else setIsNameMissing(true);
  };

  return (
    <Modal
      titleId="rename-design-title"
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <h2
        id="rename-design-title"
        className="font-display text-[26px] leading-8"
      >
        Rename design
      </h2>
      <TextField
        id="design-name"
        label="Design name"
        value={value}
        error={isNameMissing ? "Enter a name." : error}
        maxLength={60}
        autoFocus
        onChange={(event) => {
          setValue(event.target.value);
          setIsNameMissing(false);
        }}
      />
      <div className="mt-2.5 flex justify-end gap-2.5">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving && <SpinnerIcon />}
          Save name
        </Button>
      </div>
    </Modal>
  );
};
