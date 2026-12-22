import { useState } from "react";

export const useFaqAccordion = (initialOpenIds: string[]) => {
  const [openIds, setOpenIds] = useState(initialOpenIds);

  const toggle = (id: string) =>
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((openId) => openId !== id)
        : [...current, id],
    );

  return { openIds, toggle };
};
