import { useState } from "react";

export const useFaqAccordion = (initialOpenId: string) => {
  const [openId, setOpenId] = useState<string | null>(initialOpenId);

  const toggle = (id: string) =>
    setOpenId((current) => (current === id ? null : id));

  return { openId, toggle };
};
