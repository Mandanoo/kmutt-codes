import React, { useState, useRef, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import calendarIcon from "../images/calendarIcon.svg";
import { CATEGORY_OPTIONS } from "../constants/categories";

const FIELD_WRAPPER_CLASS = "flex w-full max-w-[520px] flex-col";
const FIELD_LABEL_CLASS = "mb-2 block font-['Jersey_25'] text-[1.15rem] text-white";
const BASE_BOX_CLASS =
  "w-full box-border rounded-[13.42px] border border-[#6366F1] bg-[rgba(99,102,241,0.30)] font-['Jersey_25'] text-[1.15rem] text-white outline-none transition-colors";

// Input Fillbox
interface TextInputProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  type?: string;
  hasError?: boolean;
  step?: string | number;
  min?: string | number;
  max?: string | number;
  showToggle?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  placeholder = "",
  value,
  onChange,
  type = "text",
  hasError = false,
  step,
  min,
  max,
  showToggle = false,
}) => {
  const [visible, setVisible] = useState(false);
  const isPasswordToggle = showToggle && type === "password";
  const effectiveType = isPasswordToggle && visible ? "text" : type;

  const input = (
    <input
      type={effectiveType}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      step={step}
      min={min}
      max={max}
      inputMode={type === "number" ? "decimal" : undefined}
      className={`${BASE_BOX_CLASS} h-[56px] py-[12px] placeholder:text-white/45 ${
        isPasswordToggle ? "pl-[18px] pr-[48px]" : "px-[18px]"
      } ${
        hasError
          ? "border-[#FF7B7B] bg-[rgba(239,68,68,0.18)] focus:bg-[rgba(239,68,68,0.26)]"
          : "focus:bg-[rgba(99,102,241,0.45)]"
      }`}
    />
  );

  return (
    <div className={FIELD_WRAPPER_CLASS}>
      <label className={FIELD_LABEL_CLASS}>{label}</label>
      {isPasswordToggle ? (
        <div className="relative">
          {input}
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 transition-colors hover:text-white"
          >
            {visible ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      ) : (
        input
      )}
    </div>
  );
};

// Input Dropdown
const DROPDOWN_OPTIONS = [...CATEGORY_OPTIONS];

type DropdownOption = {
  label: string;
  value: string;
};

interface DropdownProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  options?: Array<string | DropdownOption>;
  allowCustomOption?: boolean;
  customOptionLabel?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder = "Select Category",
  value,
  onChange,
  options,
  allowCustomOption = false,
  customOptionLabel = "Others",
}) => {
  const dropdownOptions = (options || DROPDOWN_OPTIONS).map((option) => 
  typeof option == "string"
    ? { label: option, value: option }
      : option
);
  const [open, setOpen] = useState(false);
  const [isCustomOption, setIsCustomOption] = useState(false);
  const [customValue, setCustomValue] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedOption = dropdownOptions.find((option) => option.value === value);
  const selectedValue = isCustomOption 
    ? customValue || customOptionLabel
    : selectedOption?.label || value;
    
  return (
    <div className={FIELD_WRAPPER_CLASS} ref={ref}>
      <label className={FIELD_LABEL_CLASS}>{label}</label>
      <div className="relative w-full">
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className={`${BASE_BOX_CLASS} flex h-[56px] items-center justify-between px-[18px] py-[12px] text-left`}
        >
          <span className={selectedValue ? "text-white" : "text-white/45"}>
            {selectedValue || placeholder}
          </span>
          <span className="ml-2 text-xs">
            {open ? "▲" : "▼"}
          </span>
        </button>

        {open && (
          <ul
            className="absolute top-[calc(100%+6px)] right-0 left-0 z-[999] m-0 list-none overflow-hidden rounded-[13.42px] border border-[#6366F1] bg-[#1e2a50] py-[6px]"
          >
            {dropdownOptions.map((opt) => (
              <li
                key={opt.value}
                onClick={() => {
                  if (allowCustomOption && opt.value === customOptionLabel) {
                    setIsCustomOption(true);
                    onChange?.("");
                  } else {
                    setIsCustomOption(false);
                    setCustomValue("");
                    onChange?.(opt.value);
                  }
                  setOpen(false);
                }}
                className="cursor-pointer px-4 py-[9px] font-['Jersey_25'] text-[1rem] text-white transition-colors hover:bg-[rgba(99,102,241,0.40)]"
              >
                {opt.label}
              </li>
            ))}
          </ul>
        )}

        {allowCustomOption && isCustomOption ? (
          <input
            type="text"
            placeholder="e.g. 5 days"
            value={customValue}
            onChange={(e) => {
              setCustomValue(e.target.value);
              onChange?.(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && customValue.trim() !== "") {
                setOpen(false);
                setIsCustomOption(false);
                onChange?.(customValue.trim());
              }
            }}
            autoFocus
            className={`${BASE_BOX_CLASS} mt-2 h-[56px] px-[18px] py-[12px] placeholder:text-white/45 focus:bg-[rgba(99,102,241,0.45)]`}
          />
        ) : null}
      </div>
    </div>
  );
};

// Input Billing Cycle Dropdown
const BILLING_OPTIONS = ["Monthly", "Quarterly", "Yearly", "Custom"];

interface BillingCycleDropdownProps {
  label: string;
  value?: string;
  onChange?: (val: string) => void;
}

export const BillingCycleDropdown: React.FC<BillingCycleDropdownProps> = ({
  label,
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const isCustom = value === "Custom" || (value?.startsWith("custom:") ?? false);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedValue = isCustom ? "Custom" : value;

  return (
    <div className={FIELD_WRAPPER_CLASS} ref={ref}>
      <label className={FIELD_LABEL_CLASS}>{label}</label>
      <div className="relative w-full">
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className={`${BASE_BOX_CLASS} flex h-[56px] items-center justify-between px-[18px] py-[12px] text-left`}
        >
          <span className={selectedValue ? "text-white" : "text-white/45"}>
            {selectedValue || "Select Billing Cycle"}
          </span>
          <span className="ml-2 text-xs">{open ? "▲" : "▼"}</span>
        </button>

        {open ? (
          <ul className="absolute top-[calc(100%+6px)] right-0 left-0 z-[999] m-0 list-none overflow-hidden rounded-[13.42px] border border-[#6366F1] bg-[#1e2a50] py-[6px]">
            {BILLING_OPTIONS.map((opt) => (
              <li
                key={opt}
                onClick={() => {
                  onChange?.(opt);
                  setOpen(false);
                }}
                className="cursor-pointer px-4 py-[9px] font-['Jersey_25'] text-[1rem] text-white transition-colors hover:bg-[rgba(99,102,241,0.40)]"
              >
                {opt}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
};
 
// Input Datepick
const MONTHS = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

interface DatePickerProps {
  label: string;
  value?: string;
  onChange?: (val: string) => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  label,
  value: valueProp,
  onChange,
}) => {
  const today = new Date();
  const defaultValue = `${String(today.getDate()).padStart(2, "0")} - ${String(today.getMonth() + 1).padStart(2, "0")} - ${today.getFullYear()}`;
  const value = valueProp !== undefined ? valueProp : defaultValue;
  const [open, setOpen] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  const handleSelect = (day: number) => {
    const dd = String(day).padStart(2, "0");
    const mm = String(viewMonth + 1).padStart(2, "0");
    const yyyy = String(viewYear);
    onChange?.(`${dd} - ${mm} - ${yyyy}`);
    setOpen(false);
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  };

  // selected value back to day for highlighting
  let selectedDay: number | null = null;
  let selectedMonth: number | null = null;
  let selectedYear: number | null = null;
  if (value) {
    const parts = value.split(" - ");
    if (parts.length === 3) {
      selectedDay = parseInt(parts[0]);
      selectedMonth = parseInt(parts[1]) - 1;
      selectedYear = parseInt(parts[2]);
    }
  }

  const isSelected = (day: number) =>
    selectedDay === day &&
    selectedMonth === viewMonth &&
    selectedYear === viewYear;

  const isToday = (day: number) =>
    day === today.getDate() &&
    viewMonth === today.getMonth() &&
    viewYear === today.getFullYear();

  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className={FIELD_WRAPPER_CLASS} ref={ref}>
      <label className={FIELD_LABEL_CLASS}>{label}</label>
      <div className="relative w-full">
        <div className={`${BASE_BOX_CLASS} flex h-[56px] items-center justify-between px-[14px]`}>
          <input
            type="text"
            value={value}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
              let formatted = digits;
              if (digits.length > 2) formatted = digits.slice(0, 2) + " - " + digits.slice(2);
              if (digits.length > 4) formatted = digits.slice(0, 2) + " - " + digits.slice(2, 4) + " - " + digits.slice(4);
              onChange?.(formatted);
            }}
            placeholder="DD - MM - YYYY"
            maxLength={14}
            className="w-full border-none bg-transparent font-['Jersey_25'] text-[1rem] text-white outline-none placeholder:text-white/45 caret-[#6366F1]"
          />
          <button type="button" onClick={() => setOpen((p) => !p)} className="ml-2 shrink-0 cursor-pointer">
            <img src={calendarIcon} width="16" height="16" alt="calendar" />
          </button>
        </div>

        {open && (
          <div
            className="absolute top-[calc(100%+8px)] left-0 z-[999] min-w-[260px] rounded-[13.42px] border border-[#6366F1] bg-[#1e2a50] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
          >
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={prevMonth}
                className="rounded-md px-2 py-[2px] font-['Jersey_25'] text-[1.1rem] text-white transition-colors hover:bg-[rgba(99,102,241,0.3)]"
              >
                ‹
              </button>

              <span className="font-['Jersey_25'] text-[1rem] text-white">
                {MONTHS[viewMonth]} {viewYear}
              </span>

              <button
                type="button"
                onClick={nextMonth}
                className="rounded-md px-2 py-[2px] font-['Jersey_25'] text-[1.1rem] text-white transition-colors hover:bg-[rgba(99,102,241,0.3)]"
              >
                ›
              </button>
            </div>

            <div className="mb-[6px] grid grid-cols-7 text-center">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <span key={d} className="py-[2px] font-['Jersey_25'] text-[0.8rem] text-white/50">
                  {d}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-[2px] text-center">
              {cells.map((day, i) =>
                day === null ? (
                  <span key={`empty-${i}`} />
                ) : (
                  <span
                    key={day}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onClick={() => handleSelect(day)}
                    className={`mx-auto block h-8 w-8 cursor-pointer rounded-full font-['Jersey_25'] text-[0.95rem] leading-8 text-white transition-colors ${
                      isSelected(day)
                        ? "bg-[#6366F1]"
                        : hoveredDay === day
                        ? "bg-[rgba(99,102,241,0.40)]"
                        : "bg-transparent"
                    } ${isToday(day) ? "border-[1.5px] border-[#a5b4fc]" : "border-none"}`}
                  >
                    {day}
                  </span>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface DateRangeValue {
  startDate: string;
  endDate: string;
}

interface DateRangePickerProps {
  value?: DateRangeValue;
  onChange?: (next: DateRangeValue) => void;
  placeholder?: string;
  compact?: boolean;
}

function formatIsoToDisplay(date: string): string {
  if (!date) {
    return "";
  }

  const parts = date.split("-");
  if (parts.length !== 3) {
    return date;
  }

  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${String(year)}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  onChange,
  placeholder = "Select Date Range",
  compact = false,
}) => {
  const today = new Date();
  const [open, setOpen] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const ref = useRef<HTMLDivElement>(null);

  const startDate = value?.startDate || "";
  const endDate = value?.endDate || "";

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleToggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next && startDate) {
        const parts = startDate.split("-");
        if (parts.length === 3) {
          const y = Number(parts[0]);
          const m = Number(parts[1]) - 1;
          if (!Number.isNaN(y) && !Number.isNaN(m)) {
            setViewYear(y);
            setViewMonth(m);
          }
        }
      }

      return next;
    });
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelect = (day: number) => {
    const picked = toIsoDate(viewYear, viewMonth, day);

    if (!startDate || (startDate && endDate)) {
      onChange?.({ startDate: picked, endDate: "" });
      return;
    }

    if (picked < startDate) {
      onChange?.({ startDate: picked, endDate: startDate });
    } else {
      onChange?.({ startDate, endDate: picked });
    }

    setOpen(false);
  };

  const isToday = (day: number) =>
    day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();

  const isSelectedStart = (day: number) => {
    const iso = toIsoDate(viewYear, viewMonth, day);
    return startDate === iso;
  };

  const isSelectedEnd = (day: number) => {
    const iso = toIsoDate(viewYear, viewMonth, day);
    return endDate === iso;
  };

  const isInRange = (day: number) => {
    if (!startDate || !endDate) {
      return false;
    }

    const iso = toIsoDate(viewYear, viewMonth, day);
    return iso > startDate && iso < endDate;
  };

  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const displayValue = startDate
    ? `${formatIsoToDisplay(startDate)}${endDate ? ` to ${formatIsoToDisplay(endDate)}` : ""}`
    : placeholder;

  return (
    <div className="relative w-full" ref={ref}>
      <button
        type="button"
        onClick={handleToggleOpen}
        className={`${BASE_BOX_CLASS} flex w-full items-center justify-between px-[14px] text-left ${
          compact ? "h-[42px] text-[1rem]" : "h-[48px]"
        }`}
      >
        <span
          className={`${startDate ? "text-white" : "text-white/45"} block max-w-full overflow-hidden text-ellipsis whitespace-nowrap`}
        >
          {displayValue}
        </span>
        <img src={calendarIcon} width="16" height="16" alt="calendar" className="ml-2 shrink-0" />
      </button>

      {open ? (
        <div className="absolute top-[calc(100%+8px)] left-0 z-[999] min-w-[280px] rounded-[13.42px] border border-[#6366F1] bg-[#1e2a50] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
          <div className="mb-2 text-sm text-white/70">
            {startDate && !endDate ? "Pick the end date" : "Pick start and end dates"}
          </div>

          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={prevMonth}
              className="rounded-md px-2 py-[2px] font-['Jersey_25'] text-[1.1rem] text-white transition-colors hover:bg-[rgba(99,102,241,0.3)]"
            >
              ‹
            </button>

            <span className="font-['Jersey_25'] text-[1rem] text-white">
              {MONTHS[viewMonth]} {viewYear}
            </span>

            <button
              type="button"
              onClick={nextMonth}
              className="rounded-md px-2 py-[2px] font-['Jersey_25'] text-[1.1rem] text-white transition-colors hover:bg-[rgba(99,102,241,0.3)]"
            >
              ›
            </button>
          </div>

          <div className="mb-[6px] grid grid-cols-7 text-center">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <span key={d} className="py-[2px] font-['Jersey_25'] text-[0.8rem] text-white/50">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-[2px] text-center">
            {cells.map((day, i) =>
              day === null ? (
                <span key={`empty-${i}`} />
              ) : (
                <span
                  key={day}
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onClick={() => handleSelect(day)}
                  className={`mx-auto block h-8 w-8 cursor-pointer rounded-full font-['Jersey_25'] text-[0.95rem] leading-8 text-white transition-colors ${
                    isSelectedStart(day) || isSelectedEnd(day)
                      ? "bg-[#6366F1]"
                      : isInRange(day)
                      ? "bg-[rgba(99,102,241,0.28)]"
                      : hoveredDay === day
                      ? "bg-[rgba(99,102,241,0.40)]"
                      : "bg-transparent"
                  } ${isToday(day) ? "border-[1.5px] border-[#a5b4fc]" : "border-none"}`}
                >
                  {day}
                </span>
              )
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
