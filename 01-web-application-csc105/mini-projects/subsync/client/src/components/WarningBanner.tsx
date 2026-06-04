import { useEffect, useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"
import { getReminders, type Reminder } from "../lib/api"

function pickSoonest(reminders: Reminder[]): Reminder | null {
  if (reminders.length === 0) return null
  return [...reminders].sort(
    (a, b) => new Date(a.triggerDate).getTime() - new Date(b.triggerDate).getTime()
  )[0]
}

function getCategoryTitle(reminder: Reminder): string {
  if (reminder.type.startsWith("TRIAL_ENDING")) {
    return "Trial Ending Soon"
  }
  return "Renewal Coming Up"
}

export function WarningBanner() {
  const [reminder, setReminder] = useState<Reminder | null>(null)
  const [displayedTitle, setDisplayedTitle] = useState("")
  const [titleDone, setTitleDone] = useState(false)

  useEffect(() => {
    let cancelled = false
    getReminders()
      .then((data) => {
        if (cancelled) return
        setReminder(pickSoonest(data))
      })
      .catch(() => {
        if (cancelled) return
        setReminder(null)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const title = reminder ? getCategoryTitle(reminder) : ""

  useEffect(() => {
    if (!title) return
    setDisplayedTitle("")
    setTitleDone(false)
    let i = 0
    const id = setInterval(() => {
      i++
      setDisplayedTitle(title.slice(0, i))
      if (i >= title.length) {
        clearInterval(id)
        setTitleDone(true)
      }
    }, 55)
    return () => clearInterval(id)
  }, [title])

  if (!reminder) return null

  return (
    <div className="relative z-10 mx-auto -mt-6 w-full max-w-[860px] px-2 sm:-mt-10 sm:px-4">
      <Alert className="relative overflow-hidden rounded-2xl border border-red-300/40 bg-red-500/[0.06] backdrop-blur-2xl px-4 py-4 sm:px-5 shadow-[inset_0_1px_0px_rgba(255,180,180,0.2),0_18px_44px_rgba(6,18,40,0.18)]">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,rgba(255,100,100,0.1)_0%,transparent_50%,rgba(255,80,80,0.05)_100%)]" />
        <div className="pointer-events-none absolute inset-y-[-120%] left-1/2 w-44 -translate-x-1/2 bg-[radial-gradient(circle,rgba(255,80,80,0.18)_0%,rgba(255,80,80,0)_68%)] blur-3xl animate-pulse-glow" />

        <div className="relative flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-3">
          <AlertTriangle className="h-5 w-5 text-[#FFC928] sm:h-6 sm:w-6" />

          <div>
            <AlertTitle className="font-display text-[1.05rem] font-bold leading-tight tracking-[0.06em] text-[#F9EFF4] sm:text-[2.2rem]">
              {displayedTitle}
              {!titleDone && (
                <span className="animate-pulse opacity-70">|</span>
              )}
            </AlertTitle>

            <AlertDescription
              className={`text-sm text-[#F9EFF4]/80 sm:text-base transition-opacity duration-700 ${
                titleDone ? "opacity-100" : "opacity-0"
              }`}
            >
              {reminder.message}
            </AlertDescription>
          </div>
        </div>
      </Alert>
    </div>
  )
}
