"use client";

import { useEffect, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { supportFaqs } from "@/content/supportFaq";

export function ResourceAccordion() {
  const [value, setValue] = useState(supportFaqs[0].id);

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (supportFaqs.some((item) => item.id === id)) setValue(id);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <Accordion.Root
      type="single"
      collapsible
      value={value}
      onValueChange={setValue}
      className="mx-auto flex w-full max-w-[760px] flex-col gap-3"
    >
      {supportFaqs.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          id={item.id}
          className="scroll-mt-28 overflow-hidden rounded-2xl border border-purple/15 bg-white"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-[17px] font-bold leading-snug text-purple hover:bg-lavender sm:px-6 sm:text-[18px]">
              <span>{item.question}</span>
              <span
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-full border border-purple/20 text-lg leading-none"
              >
                <span className="group-data-[state=open]:hidden">+</span>
                <span className="hidden group-data-[state=open]:inline">–</span>
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-5 pb-5 text-[17px] leading-[1.6] text-purple sm:px-6 sm:pb-6">
            <p>{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
