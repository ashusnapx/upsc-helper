"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, Variants } from "framer-motion";
import { ChevronsUpDown, Check, Save, RotateCcw, Info } from "lucide-react";
import { cn } from "@/lib/utils";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

import { GS_OPTIONS, LITERATURES, OPTIONALS } from "../constants/constant";

type SectionKey = "intro" | "body" | "conclusion";

const limits: Record<SectionKey, number> = {
  intro: 120,
  body: 700,
  conclusion: 150,
};

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};
const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

const countWords = (text: string) =>
  text.trim().split(/\s+/).filter(Boolean).length;
const estimateReadTime = (totalWords: number) =>
  Math.max(1, Math.round(totalWords / 200));

type SubjectGroupKey = "GS & Essay" | "Optionals" | "Literature";
type SubjectOption = { value: string; label: string };
type SubjectGroup = { heading: SubjectGroupKey; items: SubjectOption[] };

// Build subject groups from arrays
const SUBJECT_GROUPS: SubjectGroup[] = [
  {
    heading: "GS & Essay",
    items: GS_OPTIONS.map((o) => ({
      value: o.value ?? o.label ?? "Essay",
      label: o.label ?? o.value,
    })),
  },
  {
    heading: "Optionals",
    items: OPTIONALS.map((o) => ({ value: o, label: o })),
  },
  {
    heading: "Literature",
    items: LITERATURES.map((o) => ({
      value: `${o} Literature`,
      label: `${o} Literature`,
    })),
  },
];

const helperText: Record<SectionKey, string> = {
  intro: "Open with a hook, add brief context, and end with a crisp thesis.",
  body: "Organize 3–4 strong points with data/examples; stay balanced and structured.",
  conclusion:
    "Synthesize the core idea and add a constructive, forward-looking way ahead.",
};

const InputForm = () => {
  const [subject, setSubject] = useState<string>("Essay");
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<SectionKey, string>>({
    intro: "",
    body: "",
    conclusion: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Derived counts
  const words = useMemo(
    () =>
      Object.fromEntries(
        (Object.keys(values) as SectionKey[]).map((k) => [
          k,
          countWords(values[k]),
        ])
      ) as Record<SectionKey, number>,
    [values]
  );
  const totalWords = words.intro + words.body + words.conclusion;
  const readMins = estimateReadTime(totalWords);

  const status = (k: SectionKey) => {
    const w = words[k];
    const limit = limits[k];
    if (w === 0) return "empty";
    if (w <= limit) return "ok";
    return "over";
  };

  const handleChange =
    (k: SectionKey) => (e: React.ChangeEvent<HTMLTextAreaElement>) =>
      setValues((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // TODO: send { subject, ...values } to API
    } finally {
      setSubmitting(false);
    }
  };

  // Draft persistence (localStorage)
  useEffect(() => {
    const raw = localStorage.getItem("mw_draft");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setSubject(parsed.subject ?? "Essay");
          setValues({
            intro: parsed.intro ?? "",
            body: parsed.body ?? "",
            conclusion: parsed.conclusion ?? "",
          });
        }
      } catch {}
    }
  }, []);
  useEffect(() => {
    const payload = JSON.stringify({ subject, ...values });
    localStorage.setItem("mw_draft", payload);
  }, [subject, values]);

  const selectedLabel =
    SUBJECT_GROUPS.flatMap((g) => g.items).find((s) => s.value === subject)
      ?.label ?? "Select Paper/Subject";

  return (
    <section id='start' className='scroll-mt-24'>
      {/* Outer wrapper aligns with Hero: same radius, border, and max width */}
      <motion.div
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionVariants}
        className='relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-black/5 bg-white text-gray-900 shadow-sm dark:border-white/10 dark:bg-gray-900 dark:text-gray-100'
      >
        {/* Soft backdrop accents to match Hero vibe */}
        <motion.div
          aria-hidden
          className='pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.18 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" as const }}
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(99,102,241,0.35) 0%, rgba(99,102,241,0) 70%)",
          }}
        />
        <motion.div
          aria-hidden
          className='pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.16 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" as const, delay: 0.1 }}
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.3) 0%, rgba(168,85,247,0) 70%)",
          }}
        />

        {/* Header bar */}
        <div className='relative z-10 border-b border-black/5 bg-gradient-to-b from-white to-white/60 px-6 py-5 dark:border-white/10 dark:from-gray-900 dark:to-gray-900/60 sm:px-8'>
          <div className='flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <h2 className='text-xl font-semibold'>Start your essay</h2>
              <p className='text-sm text-gray-600 dark:text-gray-300'>
                Pick a paper/optional and write within limits. AI will
                fact‑check numbers and suggest placements on submit. [11][2]
              </p>
            </div>
            <div className='flex items-center gap-2'>
              <Badge
                variant='secondary'
                className='bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
              >
                {totalWords} words • ~{readMins} min read
              </Badge>
              <Button
                type='button'
                variant='outline'
                className='gap-2'
                onClick={() => {
                  setSubject("Essay");
                  setValues({ intro: "", body: "", conclusion: "" });
                }}
              >
                <RotateCcw className='h-4 w-4' />
                Reset
              </Button>
              <Button
                type='button'
                variant='outline'
                className='gap-2'
                onClick={() => {
                  const payload = JSON.stringify({ subject, ...values });
                  localStorage.setItem("mw_draft", payload);
                }}
              >
                <Save className='h-4 w-4' />
                Save draft
              </Button>
            </div>
          </div>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit}
          className='relative z-10 space-y-6 px-6 py-6 sm:px-8'
        >
          {/* Subject picker */}
          <div className='w-full'>
            <label className='mb-1 block text-sm font-medium'>
              Select Paper/Subject
            </label>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  role='combobox'
                  aria-expanded={open}
                  className='w-full justify-between bg-white text-gray-900 hover:bg-gray-50 dark:bg-gray-950 dark:text-gray-100'
                >
                  <span className='truncate'>{selectedLabel}</span>
                  <ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-60' />
                </Button>
              </PopoverTrigger>
              <PopoverContent className='w-[--radix-popover-trigger-width] p-0'>
                <Command className='bg-white dark:bg-gray-950'>
                  <CommandInput
                    placeholder='Search subjects...'
                    className='placeholder:text-gray-400'
                  />
                  <CommandList className='max-h-72'>
                    <CommandEmpty>No subject found.</CommandEmpty>
                    {SUBJECT_GROUPS.map((group, gi) => (
                      <React.Fragment key={group.heading}>
                        {gi > 0 && <CommandSeparator />}
                        <CommandGroup heading={group.heading}>
                          {group.items.map((s) => (
                            <CommandItem
                              key={s.value}
                              value={s.label}
                              onSelect={() => {
                                setSubject(s.value);
                                setOpen(false);
                              }}
                              className='cursor-pointer'
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  subject === s.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {s.label}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </React.Fragment>
                    ))}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            <p className='mt-1 text-xs text-gray-600 dark:text-gray-400'>
              Includes GS1–GS4, Essay, 25+ optionals, and 20+ literature
              subjects. [2]
            </p>
          </div>

          <Separator className='my-2' />

          {/* Sections grid */}
          <motion.div
            variants={listVariants}
            initial='hidden'
            whileInView='show'
            viewport={{ once: true, amount: 0.2 }}
            className='grid grid-cols-1 gap-5 sm:grid-cols-3'
          >
            {(["intro", "body", "conclusion"] as SectionKey[]).map((k) => {
              const w = words[k];
              const limit = limits[k];
              const st = status(k);
              const overBy = Math.max(0, w - limit);
              const okRatio = Math.min(1, w / limit);
              const barColor =
                st === "over"
                  ? "bg-rose-500"
                  : okRatio > 0.85
                  ? "bg-amber-500"
                  : "bg-emerald-500";

              return (
                <motion.div
                  key={k}
                  variants={itemVariants}
                  className='flex flex-col rounded-xl border border-black/5 bg-gray-50 p-3 shadow-sm dark:border-white/10 dark:bg-gray-950'
                >
                  <div className='mb-2 flex items-center justify-between'>
                    <label className='text-sm font-medium capitalize'>
                      {k}
                    </label>
                    <span className='inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400'>
                      <Info className='h-3.5 w-3.5' />
                      {helperText[k]}
                    </span>
                  </div>
                  <textarea
                    rows={k === "body" ? 12 : 8}
                    value={values[k]}
                    onChange={handleChange(k)}
                    placeholder={
                      k === "intro"
                        ? "Hook + context + thesis..."
                        : k === "body"
                        ? "Key arguments, examples, data..."
                        : "Summarize + way forward..."
                    }
                    className={cn(
                      "min-h-[140px] w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none transition",
                      "text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200",
                      "dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:ring-indigo-300",
                      st === "over"
                        ? "border-rose-500 focus:border-rose-500 focus:ring-rose-200 dark:focus:ring-rose-300"
                        : "border-black/10 dark:border-white/10"
                    )}
                  />
                  <div className='mt-2 h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-800'>
                    <div
                      className={cn(
                        "h-1.5 rounded-full transition-[width] duration-300 ease-out",
                        barColor
                      )}
                      style={{ width: `${Math.min(100, (w / limit) * 100)}%` }}
                    />
                  </div>
                  <div className='mt-1 flex items-center justify-between text-xs'>
                    <span
                      className={
                        st === "over"
                          ? "font-medium text-rose-600 dark:text-rose-400"
                          : "text-gray-600 dark:text-gray-400"
                      }
                    >
                      {w}/{limit} words{" "}
                      {st === "over" ? `(over by ${overBy})` : ""}
                    </span>
                    <span className='text-gray-500 dark:text-gray-500'>
                      {st === "over"
                        ? "Reduce words"
                        : okRatio > 0.85
                        ? "Near limit"
                        : "Good"}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom bar (mobile sticky) */}
          <div className='sticky bottom-2 z-20 mt-4 sm:static'>
            <div className='rounded-xl border border-black/5 bg-white/80 p-3 backdrop-blur dark:border-white/10 dark:bg-gray-900/80 sm:bg-transparent sm:p-0 sm:backdrop-blur-0'>
              <div className='flex flex-col justify-between gap-3 sm:flex-row sm:items-center'>
                <p className='text-xs text-gray-600 dark:text-gray-400'>
                  Tip: Strong topic sentences + data + way forward = higher
                  marks. [12]
                </p>
                <div className='flex items-center gap-2'>
                  <Button
                    type='button'
                    variant='outline'
                    onClick={() => {
                      const payload = JSON.stringify({ subject, ...values });
                      localStorage.setItem("mw_draft", payload);
                    }}
                  >
                    <Save className='mr-2 h-4 w-4' />
                    Save draft
                  </Button>
                  <Button
                    type='submit'
                    disabled={submitting}
                    className='bg-indigo-600 text-white hover:bg-indigo-500'
                  >
                    {submitting ? "Analyzing…" : "Submit for Analysis"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default InputForm;
