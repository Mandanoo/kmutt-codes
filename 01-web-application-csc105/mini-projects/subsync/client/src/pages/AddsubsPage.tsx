import { useEffect, useState } from "react"
import { useLocation, useNavigate, useParams } from "react-router-dom"

import type { ProfilePageProps } from "../AppRouter"
import Button from "../components/Button"
import { BillingCycleDropdown, DatePicker, Dropdown, TextInput } from "../components/Input"
import {
	addParticipantRequest,
	createSubscriptionRequest,
	getCategories,
	getParticipantsRequest,
	getSubscriptionRequest,
	getSubscriptionsRequest,
	removeParticipantRequest,
	updateSubscriptionRequest,
	type ApiSubscription,
	type Category,
	type CreateSubscriptionRequest,
	type Participant,
	type UpdateSubscriptionRequest,
} from "../lib/api"
import { convertCurrency, normalizeCurrency } from "../lib/currency"
import { formDateToIso, mapBillingCycle } from "../lib/date"
import zubi5 from "../images/zubi5.svg"
// import type { CategoryOption } from "@/constants/categories"

type FeatureToggle = {
	id: string
	label: string
}

type FieldErrors = {
	appName?: string
	cost?: string
	billingCycle?: string
	categoryId?: string
	startDate?: string
	nextBillingDate?: string
}

// type CategoryOption = {
// 	id: number
// 	name: string
// }



const featureToggleOptions: FeatureToggle[] = [
	{ id: "free-trial", label: "Free Trial" },
	{ id: "auto-pay", label: "Auto Pay" },
	{ id: "study-mode", label: "Study Mode" },
	{ id: "play-mode", label: "Play Mode" },
]

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DATE_INPUT_PATTERN = /^(\d{2})\s-\s(\d{2})\s-\s(\d{4})$/

function parseInputDate(value: string): Date | null {
	const match = value.match(DATE_INPUT_PATTERN)
	if (!match) return null

	const day = Number(match[1])
	const month = Number(match[2])
	const year = Number(match[3])
	const parsed = new Date(year, month - 1, day)

	if (
		parsed.getFullYear() !== year ||
		parsed.getMonth() !== month - 1 ||
		parsed.getDate() !== day
	) {
		return null
	}

	return parsed
}

function formatInputDate(date: Date): string {
	const day = String(date.getDate()).padStart(2, "0")
	const month = String(date.getMonth() + 1).padStart(2, "0")
	const year = String(date.getFullYear())
	return `${day} - ${month} - ${year}`
}

function toFormDate(value: string) {
	if (value.includes(" - ")) return value

	const parsed = new Date(value)
	if (!Number.isNaN(parsed.getTime())) {
		return formatInputDate(parsed)
	}

	const parts = value.split("/")
	if (parts.length === 3) {
		const [dd, mm, yyyy] = parts
		return `${dd.padStart(2, "0")} - ${mm.padStart(2, "0")} - ${yyyy}`
	}

	return value
}

function toFormBillingCycle(value: string) {
	const normalized = value.trim().toUpperCase()

	if (normalized === "MONTHLY") return "Monthly"
	if (normalized === "QUARTERLY") return "Quarterly"
	if (normalized === "YEARLY") return "Yearly"
	if (normalized === "WEEKLY") return "Weekly"

	return value
}

function translateServerError(message: string): string {
	if (!message) return "Could not save subscription. Please try again."

	const lower = message.toLowerCase()

	if (lower.includes("missing") && lower.includes("token")) {
		return "Your session has expired. Please log in again."
	}
	if (lower.includes("expired") || lower.includes("invalid token")) {
		return "Your session has expired. Please log in again."
	}
	if (lower.includes("network") || lower.includes("failed to fetch")) {
		return "Cannot reach the server. Check your connection and try again."
	}
	if (lower.startsWith("request failed: 5")) {
		return "Server error while saving. Please try again in a moment."
	}

	return message
}

function toApiSubscriptionBillingCycle(subscription: ApiSubscription) {
	if (subscription.billingCycle === "CUSTOM") {
		return "Custom"
	}
	return toFormBillingCycle(subscription.billingCycle)
}

const MS_PER_DAY = 1000 * 60 * 60 * 24

function computeNextBillingDate(start: Date, cycle: string): Date | null {
	const normalizedCycle = cycle.trim().toLowerCase()
	const nextDate = new Date(start)

	if (normalizedCycle === "weekly") {
		nextDate.setDate(nextDate.getDate() + 7)
		return nextDate
	}

	if (normalizedCycle === "monthly") {
		nextDate.setMonth(nextDate.getMonth() + 1)
		return nextDate
	}

	if (normalizedCycle === "quarterly") {
		nextDate.setMonth(nextDate.getMonth() + 3)
		return nextDate
	}

	if (normalizedCycle === "yearly") {
		nextDate.setFullYear(nextDate.getFullYear() + 1)
		return nextDate
	}

	return null
}

function daysBetween(start: Date, end: Date): number {
	return Math.round((end.getTime() - start.getTime()) / MS_PER_DAY)
}

function FieldError({ message }: { message?: string }) {
	return (
		<div className="mt-1 min-h-[1.1rem]">
			{message ? (
				<p className="break-words font-['Jersey_25'] text-[13px] leading-4 text-[#FF8E8E]">
					{message}
				</p>
			) : null}
		</div>
	)
}

function AddsubsPage({ profile }: ProfilePageProps) {
	const navigate = useNavigate()
	const location = useLocation()
	const { id } = useParams()
	const subscriptionId = Number(id)
	const isEditMode = Number.isFinite(subscriptionId)
	const currency = normalizeCurrency(profile.currency)
	const returnTo = (
		typeof location.state === "object" &&
		location.state !== null &&
		"returnTo" in location.state &&
		(location.state as { returnTo?: unknown }).returnTo === "/split-pay"
	)
		? "/split-pay"
		: "/subscriptions"

	const [appName, setAppName] = useState("")
	const [cost, setCost] = useState("")
	const [billingCycle, setBillingCycle] = useState("")
	const [startDate, setStartDate] = useState("")
	const [nextBillingDate, setNextBillingDate] = useState("")
	const [splitWith, setSplitWith] = useState("")
	const [sharedEmails, setSharedEmails] = useState<string[]>([])
	const [existingParticipants, setExistingParticipants] = useState<Participant[]>([])
	const [emailError, setEmailError] = useState("")
	const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
	const [activeSubscriptions, setActiveSubscriptions] = useState(0)
	const [trialSubscriptions, setTrialSubscriptions] = useState(0)
	const [categories, setCategories] = useState<Category[]>([])
	const [submitError, setSubmitError] = useState("")
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [categoryId, setCategoryId] = useState("")
	const [isLoadingSubscription, setIsLoadingSubscription] = useState(false)

	const clearFieldError = (field: keyof FieldErrors) => {
		setFieldErrors((prev) => {
			if (!prev[field]) return prev
			const next = { ...prev }
			delete next[field]
			return next
		})
	}

	useEffect(() => {
		let isCancelled = false

		async function fetchCategories() {
			try {
				const data = await getCategories()
				if (!isCancelled) {
					setCategories(data)

				}
			} catch (error) {
				console.error("Failed to fetch categories:", error)

				if (!isCancelled) {
					setCategories([])
					setCategoryId("")
				}
			}
		}

		fetchCategories()

		return () => {
			isCancelled = true
		}
	}, [])

	useEffect(() => {
		let isCancelled = false

		getSubscriptionsRequest({ includeShared: true })
			.then((items) => {
				if (isCancelled) return
				setActiveSubscriptions(items.filter((item) => item.status === "ACTIVE").length)
				setTrialSubscriptions(items.filter((item) => item.status === "TRIAL").length)
			})
			.catch(() => {
				if (isCancelled) return
				setActiveSubscriptions(0)
				setTrialSubscriptions(0)
			})

		return () => {
			isCancelled = true
		}
	}, [])

	useEffect(() => {
		if (!isEditMode) {
			return
		}

		let isMounted = true
		setIsLoadingSubscription(true)

		Promise.all([
			getSubscriptionRequest(subscriptionId),
			getParticipantsRequest(subscriptionId),
		])
			.then(([subscription, participants]) => {
				if (!isMounted) return

				setAppName(subscription.appName)
				setCost(String(convertCurrency(subscription.priceCents / 100, subscription.currency, currency)))
				setBillingCycle(toApiSubscriptionBillingCycle(subscription))
				setCategoryId(String(subscription.category?.id ?? subscription.categoryId ?? ""))
				setStartDate(toFormDate(subscription.startDate))
				setNextBillingDate(toFormDate(subscription.nextBillingDate))
				setSelectedFeatures([
					...(subscription.status === "TRIAL" ? ["free-trial"] : []),
					...(subscription.isAutoPay ? ["auto-pay"] : []),
					...(subscription.usageMode === "STUDY" ? ["study-mode"] : []),
					...(subscription.usageMode === "PLAY" ? ["play-mode"] : []),
				])
				setExistingParticipants(participants)
				setSharedEmails([])
				setSplitWith("")
				setEmailError("")
				setFieldErrors({})
				setSubmitError("")
			})
			.catch(() => {
				if (!isMounted) return
				navigate("/subscriptions")
			})
			.finally(() => {
				if (isMounted) {
					setIsLoadingSubscription(false)
				}
			})

		return () => {
			isMounted = false
		}
	}, [currency, isEditMode, navigate, subscriptionId])

	const handleAppNameChange = (value: string) => {
		setAppName(value)
		clearFieldError("appName")
	}

	const handleCategoryChange = (value: string) => {
		setCategoryId(value)
		clearFieldError("categoryId")
	}

	const handleCostChange = (value: string) => {
		const normalizedValue = value.replace(/,/g, ".").replace(/[^\d.]/g, "")
		const [integerPart = "", ...decimalParts] = normalizedValue.split(".")
		const nextCost =
			decimalParts.length > 0 ? `${integerPart}.${decimalParts.join("")}` : integerPart

		setCost(nextCost)
		clearFieldError("cost")
	}

	const handleNextBillingDateChange = (value: string) => {
		setNextBillingDate(value)

		const start = parseInputDate(startDate)
		const next = parseInputDate(value)

		if (start && next && next < start) {
			setFieldErrors((prev) => ({
				...prev,
				nextBillingDate: "Next billing date cannot be earlier than start date.",
			}))
			return
		}

		clearFieldError("nextBillingDate")
	}

	const handleStartDateChange = (value: string) => {
		setStartDate(value)
		clearFieldError("startDate")

		const start = parseInputDate(value)
		if (!start) {
			return
		}

		const autoNextBillingDate = computeNextBillingDate(start, billingCycle)
		if (!autoNextBillingDate) {
			return
		}

		setNextBillingDate(formatInputDate(autoNextBillingDate))
		clearFieldError("nextBillingDate")
	}

	const handleBillingCycleChange = (value: string) => {
		setBillingCycle(value)
		clearFieldError("billingCycle")

		const start = parseInputDate(startDate)
		if (!start) {
			return
		}

		const autoNextBillingDate = computeNextBillingDate(start, value)
		if (!autoNextBillingDate) {
			return
		}

		setNextBillingDate(formatInputDate(autoNextBillingDate))
		clearFieldError("nextBillingDate")
	}

	const handleFeatureToggle = (featureId: string) => {
		setSelectedFeatures((currentFeatures) => {
			const isSelected = currentFeatures.includes(featureId)

			if (isSelected) {
				return currentFeatures.filter((id) => id !== featureId)
			}

			if (featureId === "study-mode") {
				return [...currentFeatures.filter((id) => id !== "play-mode"), featureId]
			}

			if (featureId === "play-mode") {
				return [...currentFeatures.filter((id) => id !== "study-mode"), featureId]
			}

			return [...currentFeatures, featureId]
		})
	}

	const handleAddSharedEmail = () => {
		const normalizedEmail = splitWith.trim().toLowerCase()

		if (!normalizedEmail) {
			setEmailError("Enter an email before adding it.")
			return
		}

		if (!EMAIL_REGEX.test(normalizedEmail)) {
			setEmailError("Enter a valid email address.")
			return
		}

		if (sharedEmails.includes(normalizedEmail)) {
			setEmailError("That email has already been added.")
			return
		}

		if (existingParticipants.some((p) => p.email === normalizedEmail)) {
			setEmailError("That email is already a participant.")
			return
		}

		setSharedEmails((currentEmails) => [...currentEmails, normalizedEmail])
		setSplitWith("")
		setEmailError("")
	}

	const handleRemoveSharedEmail = (emailToRemove: string) => {
		setSharedEmails((currentEmails) => currentEmails.filter((email) => email !== emailToRemove))
	}

	const handleRemoveExistingParticipant = (participantId: number) => {
		removeParticipantRequest(subscriptionId, participantId)
			.then(() => {
				setExistingParticipants((current) => current.filter((p) => p.id !== participantId))
			})
			.catch(() => {})
	}

	const validateAndBuildPayload = ():
		| { ok: true; payload: CreateSubscriptionRequest }
		| { ok: false; errors: FieldErrors } => {
		const errors: FieldErrors = {}

		const trimmedName = appName.trim()
		if (!trimmedName) {
			errors.appName = "App name is required."
		} else if (trimmedName.length > 100) {
			errors.appName = "App name must be 100 characters or fewer."
		}

		const numericCost = Number(cost)
		if (cost.trim() === "") {
			errors.cost = "Amount is required."
		} else if (!Number.isFinite(numericCost)) {
			errors.cost = "Enter a valid amount."
		} else if (numericCost < 0) {
			errors.cost = "Amount cannot be negative."
		} else if (numericCost > 1_000_000) {
			errors.cost = "Amount looks too large. Please double-check."
		}

		if (billingCycle !== "Custom" && !["Weekly", "Monthly", "Quarterly", "Yearly"].includes(billingCycle)) {
			errors.billingCycle = "Select a billing cycle."
		}

		const selectedCategory = categories.find((item) => String(item.id) === categoryId)
		if (!categoryId) {
			errors.categoryId = "Select a category."
		} else if (!selectedCategory) {
			errors.categoryId = "Selected category is no longer available."
		}

		const startDateIso = formDateToIso(startDate)
		const start = parseInputDate(startDate)
		if (!startDate.trim()) {
			errors.startDate = "Start date is required."
		} else if (!startDateIso || !start) {
			errors.startDate = "Enter a valid date as DD - MM - YYYY."
		}

		const next = parseInputDate(nextBillingDate)
		if (!nextBillingDate.trim()) {
			errors.nextBillingDate = "Next billing date is required."
		} else if (!next) {
			errors.nextBillingDate = "Enter a valid date as DD - MM - YYYY."
		} else if (start && next < start) {
			errors.nextBillingDate = "Next billing date cannot be earlier than start date."
		} else if (billingCycle === "Custom" && start && daysBetween(start, next) < 1) {
			errors.nextBillingDate = "Next billing date must be at least 1 day after start date."
		}

		const hasFreeTrial = selectedFeatures.includes("free-trial")
		const usageMode = selectedFeatures.includes("study-mode")
			? "STUDY"
			: selectedFeatures.includes("play-mode")
				? "PLAY"
				: null
		const trialEndsAt = hasFreeTrial ? formDateToIso(nextBillingDate) : null
		if (hasFreeTrial && !trialEndsAt && !errors.nextBillingDate) {
			errors.nextBillingDate = "Free Trial needs a valid trial end date (next billing date)."
		}

		if (Object.keys(errors).length > 0 || !selectedCategory || !startDateIso) {
			return { ok: false, errors }
		}

		const cyclePayload =
			billingCycle === "Custom" && start && next
				? {
						billingCycle: "CUSTOM" as const,
						customIntervalUnit: "DAYS" as const,
						customIntervalValue: daysBetween(start, next),
					}
				: mapBillingCycle(billingCycle)

		return {
			ok: true,
			payload: {
				categoryId: selectedCategory.id,
				appName: trimmedName,
				priceCents: Math.round(numericCost * 100),
				currency,
				startDate: startDateIso,
				status: hasFreeTrial ? "TRIAL" : "ACTIVE",
				isAutoPay: selectedFeatures.includes("auto-pay"),
				usageMode,
				...(hasFreeTrial && trialEndsAt ? { trialEndsAt } : {}),
				...cyclePayload,
			},
		}
	}

	const handleSaveSubscription = async () => {
		setSubmitError("")

		const result = validateAndBuildPayload()
		if (!result.ok) {
			setFieldErrors(result.errors)
			setSubmitError("Please fix the highlighted fields before saving.")
			return
		}

		if (splitWith.trim()) {
			setEmailError("Click Add or press Enter to include this email before saving.")
			return
		}

		setFieldErrors({})
		setEmailError("")

		try {
			setIsSubmitting(true)
			if (isEditMode) {
				const updateBody: UpdateSubscriptionRequest = {
					...result.payload,
					...(selectedFeatures.includes("free-trial") ? {} : { trialEndsAt: null }),
				}
				await updateSubscriptionRequest(subscriptionId, updateBody)
				if (sharedEmails.length > 0) {
					await Promise.all(
						sharedEmails.map((email) => addParticipantRequest(subscriptionId, email))
					)
					navigate("/split-pay")
					return
				}
				navigate(returnTo)
				return
			}

			const subscription = await createSubscriptionRequest(result.payload)
			if (sharedEmails.length > 0) {
				await Promise.all(
					sharedEmails.map((email) => addParticipantRequest(subscription.id, email))
				)
				navigate("/split-pay")
				return
			}
			navigate("/subscriptions")
		} catch (err) {
			const rawMessage = err instanceof Error ? err.message : ""
			setSubmitError(translateServerError(rawMessage))
		} finally {
			setIsSubmitting(false)
		}
	}

	const categoryOptions = categories.map((item) => ({
		label: item.name,
		value: String(item.id),
	}))

	const customCycleDays = (() => {
		if (billingCycle !== "Custom") return null
		const start = parseInputDate(startDate)
		const next = parseInputDate(nextBillingDate)
		if (!start || !next) return null
		const days = daysBetween(start, next)
		return days >= 1 ? days : null
	})()

	return (
		<div className="min-h-screen bg-[#1E3A5F] text-white">
			<main className="px-12 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
				<div className="mx-auto grid w-full max-w-[1420px] gap-4 lg:grid-cols-[minmax(0,720px)_minmax(380px,500px)] lg:items-stretch lg:justify-center">
					<section className="w-full rounded-[28px] border border-[#4157A7]/35 bg-[#223E66]/65 px-5 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:px-7 sm:py-8">
						<h1 className="mb-6 text-3xl font-bold tracking-wide sm:text-4xl">
							{isEditMode ? "Edit Subscription" : "Add Subscription"}
						</h1>

						<form
							className="space-y-4"
							onSubmit={(event) => {
								event.preventDefault()
								if (isSubmitting || isLoadingSubscription) return
								handleSaveSubscription()
							}}
						>
							<div className="grid gap-5 sm:grid-cols-2 sm:gap-x-5">
								<div className="space-y-5">
									<div>
										<TextInput
											label="App Name"
											value={appName}
											onChange={handleAppNameChange}
											placeholder="e.g. Netflix"
											hasError={Boolean(fieldErrors.appName)}
										/>
										<FieldError message={fieldErrors.appName} />
									</div>
									<div>
										<TextInput
											label={`Amount (${currency})`}
											value={cost}
											onChange={handleCostChange}
											type="number"
											step="0.01"
											min="0"
											placeholder="e.g. 199.99"
											hasError={Boolean(fieldErrors.cost)}
										/>
										<FieldError message={fieldErrors.cost} />
									</div>
									<div>
										<DatePicker label="Start Date" value={startDate} onChange={handleStartDateChange} />
										<FieldError message={fieldErrors.startDate} />
									</div>

								</div>

								<div className="space-y-5">
									<div>
										<BillingCycleDropdown
											label="Billing Cycle"
											value={billingCycle}
											onChange={handleBillingCycleChange}
										/>
										<FieldError message={fieldErrors.billingCycle} />
									</div>
									<div>
										<Dropdown
											label="Category"
											value={categoryId}
											onChange={handleCategoryChange}
											options={categoryOptions}
											placeholder="Select Category"
										/>
										<FieldError message={fieldErrors.categoryId} />
									</div>
									<div>
										<DatePicker
											label="Next Billing Date"
											value={nextBillingDate}
											onChange={handleNextBillingDateChange}
										/>
										<FieldError message={fieldErrors.nextBillingDate} />
										{customCycleDays !== null ? (
											<p className="mt-1 font-['Jersey_25'] text-[1.25rem] leading-snug text-[#A5B4FC]">
												Custom cycle · {customCycleDays} day{customCycleDays === 1 ? "" : "s"} between billings
											</p>
										) : null}
									</div>
								</div>
							</div>

							<div>
								<p className="mb-3 font-['Jersey_25'] text-[1.15rem] text-white">Subscription Options</p>
								<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
									{featureToggleOptions.map((toggle) => (
										<label
											key={toggle.id}
											className="flex w-full cursor-pointer items-center gap-3 rounded-[13.42px] border border-[#5B6BFF]/55 bg-[rgba(99,102,241,0.18)] px-4 py-3 font-['Jersey_25'] text-[1.05rem] tracking-[0.03em] text-white transition-colors hover:bg-[rgba(99,102,241,0.26)]"
										>
											<input
												type="checkbox"
												checked={selectedFeatures.includes(toggle.id)}
												onChange={() => handleFeatureToggle(toggle.id)}
												className="h-5 w-5 cursor-pointer accent-[#5B6BFF]"
											/>
											<span className="flex-1">{toggle.label}</span>
										</label>
									))}
								</div>
							</div>

							<div>
								<label className="mb-1 block font-['Jersey_25'] text-[1.15rem] text-white">
									Optional Shared With (emails)
								</label>
								<div className="flex flex-col gap-3 sm:flex-row sm:items-start">
									<div className="w-full max-w-[520px]">
										<div
											className={`rounded-[13.42px] border ${
												emailError ? "border-[#FF8F8F]" : "border-[#6366F1]"
											} bg-[rgba(99,102,241,0.30)] px-[18px] py-[12px]`}
										>
											<input
												type="email"
												value={splitWith}
												onChange={(e) => {
													setSplitWith(e.target.value)
													if (emailError) {
														setEmailError("")
													}
												}}
												onKeyDown={(e) => {
													if (e.key === "Enter") {
														e.preventDefault()
														handleAddSharedEmail()
													}
												}}
												placeholder="participant@example.com"
												className="w-full bg-transparent font-['Jersey_25'] text-[1.15rem] text-white outline-none placeholder:text-white/45"
											/>
										</div>

										{emailError ? (
											<p className="mt-1 text-sm text-[#FFB3B3]">{emailError}</p>
										) : null}

										<div className="mt-2 flex flex-wrap gap-2">
											{existingParticipants.map((participant) => (
												<span
													key={participant.id}
													className="inline-flex items-center gap-2 rounded-full border border-[#5B9CF5]/50 bg-[rgba(91,156,245,0.18)] px-3 py-2 text-sm text-white"
												>
													{participant.email}
													<button
														type="button"
														onClick={() => handleRemoveExistingParticipant(participant.id)}
														className="text-sm text-white/80 transition-opacity hover:opacity-100"
														aria-label={`Remove ${participant.email}`}
													>
														x
													</button>
												</span>
											))}
											{sharedEmails.map((email) => (
												<span
													key={email}
													className="inline-flex items-center gap-2 rounded-full border border-[#7E6AF5]/50 bg-[rgba(126,106,245,0.18)] px-3 py-2 text-sm text-white"
												>
													{email}
													<button
														type="button"
														onClick={() => handleRemoveSharedEmail(email)}
														className="text-sm text-white/80 transition-opacity hover:opacity-100"
														aria-label={`Remove ${email}`}
													>
														x
													</button>
												</span>
											))}
										</div>
									</div>

									<Button
										type="button"
										variant="outline"
										onClick={handleAddSharedEmail}
										className="h-[56px] rounded-[13.42px] px-6 text-[1.1rem] whitespace-nowrap"
									>
										Add
									</Button>
								</div>
							</div>

							<div className="space-y-3">
								{submitError ? (
									<div
										role="alert"
										className="rounded-[12px] border border-[#FF8F8F]/60 bg-[rgba(255,143,143,0.12)] px-4 py-3"
									>
										<p className="break-words text-sm text-[#FFB3B3]">{submitError}</p>
									</div>
								) : null}

								<div className="grid gap-3 sm:grid-cols-2">
									<Button
										type="submit"
										variant="default"
										disabled={isSubmitting || isLoadingSubscription}
										className="h-[56px] w-full rounded-[18px] text-[1.2rem]"
									>
										{isSubmitting ? "Saving..." : isEditMode ? "Save Changes" : "Create Subscription"}
									</Button>
									<Button
										type="button"
										variant="outline"
										onClick={() => navigate(returnTo)}
										className="h-[56px] w-full rounded-[18px] text-[1.2rem]"
									>
										Cancel
									</Button>
								</div>
							</div>
						</form>
					</section>

					<aside className="mx-auto flex w-full max-w-[520px] flex-col justify-center gap-8 bg-transparent p-6 lg:mr-0 lg:ml-auto lg:min-h-full lg:self-stretch">
						<div className="flex min-h-[180px] items-center justify-center p-4 sm:min-h-[210px]">
							<img
								src={zubi5}
								alt="Zubi mascot"
								className="animate-float h-[240px] w-full max-w-[300px] object-contain sm:h-[280px] sm:max-w-[340px]"
							/>
						</div>

						<div className="grid gap-4 sm:grid-cols-2">
							<div className="rounded-2xl border border-[#4E63C2]/45 bg-[rgba(46,74,114,0.42)] px-5 py-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
								<p className="font-['Jersey_25'] text-[1.25rem] tracking-[0.05em] text-white/90 sm:text-[1.35rem]">
								Active Subs
								</p>
								<div className="mt-4 font-['Jersey_25'] text-[4rem] leading-none text-[#9A90FF] drop-shadow-[0_0_16px_rgba(154,144,255,0.28)] sm:text-[4.6rem]">
								{activeSubscriptions}
								</div>
							</div>

							<div className="rounded-2xl border border-[#4E63C2]/45 bg-[rgba(46,74,114,0.42)] px-5 py-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
								<p className="font-['Jersey_25'] text-[1.25rem] tracking-[0.05em] text-white/90 sm:text-[1.35rem]">
								Trial Subs
								</p>
								<div className="mt-4 font-['Jersey_25'] text-[4rem] leading-none text-[#4DE5E5] drop-shadow-[0_0_16px_rgba(77,229,229,0.25)] sm:text-[4.6rem]">
								{trialSubscriptions}
								</div>
							</div>
						</div>

					</aside>
				</div>
			</main>
		</div>
	)
}

export default AddsubsPage
