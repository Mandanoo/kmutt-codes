import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import type { ProfilePageProps } from "../AppRouter"
import Button from "../components/Button"
import { DateRangePicker, Dropdown } from "../components/Input"
import {
	createReviewPeriod,
	deleteReviewPeriod,
	getReviewPeriods,
	logoutRequest,
	updateReviewPeriod,
	type ReviewPeriod,
} from "../lib/api"
import { currencyOptions } from "../lib/currency"
import { defaultProfile, PROFILE_STORAGE_KEY, type ExamRange } from "../lib/profile"

function formatIsoDate(date: string): string {
	if (!date) {
		return ""
	}

	const parts = date.split("-")
	if (parts.length !== 3) {
		return date
	}

	return `${parts[2]}/${parts[1]}/${parts[0]}`
}

function dateOnlyFromApi(value: string): string {
	const parsed = new Date(value)
	if (Number.isNaN(parsed.getTime())) {
		return value.slice(0, 10)
	}

	return parsed.toISOString().slice(0, 10)
}

function dateOnlyToApi(value: string): string {
	return new Date(`${value}T00:00:00.000Z`).toISOString()
}

function reviewPeriodToExamRange(period: ReviewPeriod): ExamRange {
	return {
		id: String(period.id),
		name: period.note?.trim() || "Exam Period",
		startDate: dateOnlyFromApi(period.startDate),
		endDate: dateOnlyFromApi(period.endDate),
	}
}

function ProfilePage({ profile, setProfile }: ProfilePageProps) {
	const navigate = useNavigate()
	const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)
	const [rangeName, setRangeName] = useState("")
	const [startDate, setStartDate] = useState("")
	const [endDate, setEndDate] = useState("")
	const [editingRangeId, setEditingRangeId] = useState<string | null>(null)
	const [showAllRanges, setShowAllRanges] = useState(false)
	const [rangeError, setRangeError] = useState("")
	const [isSavingRange, setIsSavingRange] = useState(false)
	const dropdownRef = useRef<HTMLDivElement | null>(null)
	const examRanges = profile.examRanges || []
 	const todayIso = new Date().toISOString().slice(0, 10)

	const sortedRanges = [...examRanges].sort((a, b) => {
		const getBucket = (start: string, end: string) => {
			if (start <= todayIso && end >= todayIso) {
				return 0
			}

			if (start > todayIso) {
				return 1
			}

			return 2
		}

		const bucketA = getBucket(a.startDate, a.endDate)
		const bucketB = getBucket(b.startDate, b.endDate)
		if (bucketA !== bucketB) {
			return bucketA - bucketB
		}

		if (bucketA === 0) {
			return a.endDate.localeCompare(b.endDate)
		}

		if (bucketA === 1) {
			return a.startDate.localeCompare(b.startDate)
		}

		return b.endDate.localeCompare(a.endDate)
	})

	const nearestRange = sortedRanges[0]

	useEffect(() => {
		if (!isLogoutModalOpen) {
			return
		}

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsLogoutModalOpen(false)
			}
		}

		document.addEventListener("keydown", handleEscape)
		return () => document.removeEventListener("keydown", handleEscape)
	}, [isLogoutModalOpen])

	useEffect(() => {
		if (!showAllRanges) {
			return
		}

		const handleOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setShowAllRanges(false)
			}
		}

		document.addEventListener("mousedown", handleOutside)
		return () => document.removeEventListener("mousedown", handleOutside)
	}, [showAllRanges])

	useEffect(() => {
		let isMounted = true

		getReviewPeriods()
			.then((periods) => {
				if (!isMounted) return

				const examRangesFromApi = periods
					.filter((period) => period.mode === "EXAM")
					.map(reviewPeriodToExamRange)

				setProfile((current) => ({ ...current, examRanges: examRangesFromApi }))
				setRangeError("")
			})
			.catch(() => {
				if (isMounted) {
					setRangeError("Unable to load exam ranges.")
				}
			})

		return () => {
			isMounted = false
		}
	}, [setProfile])

	const confirmLogout = async () => {
		setIsLogoutModalOpen(false)
		try {
			await logoutRequest()
		} finally {
			setProfile(defaultProfile)
			window.localStorage.removeItem(PROFILE_STORAGE_KEY)
		}
		navigate("/")
	}

	const resetRangeForm = () => {
		setRangeName("")
		setStartDate("")
		setEndDate("")
		setEditingRangeId(null)
		setRangeError("")
	}

	const handleSaveRange = async () => {
		const trimmedName = rangeName.trim()
		if (!trimmedName || !startDate || !endDate) {
			setRangeError("Please fill in name, start date, and end date.")
			return
		}

		if (startDate > endDate) {
			setRangeError("Start date must be before or equal to end date.")
			return
		}

		try {
			setIsSavingRange(true)
			const requestBody = {
				mode: "EXAM" as const,
				startDate: dateOnlyToApi(startDate),
				endDate: dateOnlyToApi(endDate),
				note: trimmedName,
			}

			if (!editingRangeId) {
				const createdRange = reviewPeriodToExamRange(await createReviewPeriod(requestBody))
				setProfile((current) => ({
					...current,
					examRanges: [...(current.examRanges || []), createdRange],
				}))
			} else {
				const reviewPeriodId = Number(editingRangeId)
				if (!Number.isInteger(reviewPeriodId) || reviewPeriodId <= 0) {
					setRangeError("This exam range must be reloaded before it can be updated.")
					return
				}

				const updatedRange = reviewPeriodToExamRange(
					await updateReviewPeriod(reviewPeriodId, requestBody),
				)
				setProfile((current) => ({
					...current,
					examRanges: (current.examRanges || []).map((range) =>
						range.id === editingRangeId ? updatedRange : range,
					),
				}))
			}

			setShowAllRanges(false)
			resetRangeForm()
		} catch (err) {
			setRangeError(err instanceof Error ? err.message : "Unable to save exam range.")
		} finally {
			setIsSavingRange(false)
		}
	}

	const handleEditRange = (rangeId: string) => {
		const target = examRanges.find((range) => range.id === rangeId)
		if (!target) {
			return
		}

		setRangeName(target.name)
		setStartDate(target.startDate)
		setEndDate(target.endDate)
		setEditingRangeId(target.id)
		setShowAllRanges(true)
		setRangeError("")
	}

	const handleDeleteRange = async (rangeId: string) => {
		const reviewPeriodId = Number(rangeId)
		if (!Number.isInteger(reviewPeriodId) || reviewPeriodId <= 0) {
			setRangeError("This exam range must be reloaded before it can be deleted.")
			return
		}

		try {
			await deleteReviewPeriod(reviewPeriodId)
			setProfile((current) => ({
				...current,
				examRanges: (current.examRanges || []).filter((range) => range.id !== rangeId),
			}))

			if (editingRangeId === rangeId) {
				resetRangeForm()
			}

			if ((examRanges.length || 0) <= 2) {
				setShowAllRanges(false)
			}
		} catch (err) {
			setRangeError(err instanceof Error ? err.message : "Unable to delete exam range.")
		}
	}

	return (
		<div className="min-h-screen bg-[#1E3A5F] px-12 py-5 text-white sm:px-6 md:px-8">
			<div className="mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-[1180px] flex-col">
				<button
					type="button"
					onClick={() => navigate("/home")}
					className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B2236] text-lg leading-none text-white transition hover:bg-[#242c46]"
					aria-label="Go back"
				>
					‹
				</button>

				<div className="flex flex-1 items-start justify-center pt-10 sm:pt-14 md:pt-18 lg:pt-24">
					<div className="flex w-full max-w-[920px] flex-col items-center gap-10 md:gap-12 lg:flex-row lg:items-center lg:justify-center lg:gap-20">
						<div className="flex w-full max-w-[260px] flex-col items-center lg:items-start">
							<div className="h-[210px] w-[210px] overflow-hidden rounded-full border-[3px] border-[#2DE2D0] bg-white sm:h-[220px] sm:w-[220px] md:h-[228px] md:w-[228px] lg:h-[230px] lg:w-[230px]">
								{profile.profileImage ? (
									<img src={profile.profileImage} alt="Profile" className="h-full w-full object-cover" />
								) : null}
							</div>

							<div className="mt-7 flex w-full flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4 lg:justify-start">
								<Button type="button" variant="gradient" onClick={() => setIsLogoutModalOpen(true)}>
									LOGOUT
								</Button>

								<Button type="button" variant="gradient" onClick={() => navigate("/edit-profile")}>
									EDIT
								</Button>
							</div>
						</div>

						<section className="flex w-full max-w-[520px] flex-col items-center text-center">
							<h1 className="max-w-full break-words font-['Jersey_25'] text-[clamp(2.6rem,6vw,4.8rem)] leading-none tracking-[0.03em] text-white">
								{profile.displayName}
							</h1>

							<p className="mt-3 max-w-full break-words text-sm text-white/75 sm:text-base">
								{profile.email}
							</p>

							<div className="mt-6 w-full rounded-2xl border border-white/15 bg-[rgba(18,30,64,0.45)] p-4 sm:p-5">
								<h2 className="font-['Jersey_25'] text-[1.3rem] leading-none text-white">Preferred Currency</h2>
								<div className="mt-3">
									<Dropdown
										label=""
										value={profile.currency}
										onChange={(value) => {
											setProfile((current) => ({
												...current,
												currency: value,
											}))
										}}
										options={currencyOptions}
										placeholder="Select Currency"
									/>
								</div>
							</div>

							<div className="mt-6 w-full rounded-2xl border border-white/15 bg-[rgba(18,30,64,0.45)] p-3 text-left sm:mt-8 sm:p-4">
								<h2 className="font-['Jersey_25'] text-[1.5rem] leading-none text-white">Exam Periods</h2>

								<div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] sm:items-center">
									<input
										type="text"
										value={rangeName}
										onChange={(event) => setRangeName(event.target.value)}
										placeholder="Name (e.g. Midterm Week)"
										className="h-[42px] w-full rounded-xl border border-[#6366F1] bg-[rgba(99,102,241,0.22)] px-3 font-['Jersey_25'] text-[0.98rem] text-white outline-none transition-colors placeholder:text-white/45 focus:bg-[rgba(99,102,241,0.35)]"
									/>

									<DateRangePicker
										value={{ startDate, endDate }}
										compact
										onChange={(next) => {
											setStartDate(next.startDate)
											setEndDate(next.endDate)
											setRangeError("")
										}}
										placeholder="Select date range"
									/>

									<Button
										type="button"
										variant="gradient"
										onClick={handleSaveRange}
										disabled={isSavingRange}
										className="px-5 py-[4px] text-[1.05rem]"
									>
										{isSavingRange ? "SAVING" : editingRangeId ? "UPDATE" : "ADD"}
									</Button>
								</div>

								{rangeError ? <p className="mt-2 font-['Jersey_25'] text-[1rem] text-[#ff9a9a]">{rangeError}</p> : null}

								<div className="relative mt-2 flex flex-wrap items-center gap-2" ref={dropdownRef}>
									{editingRangeId ? (
										<button
											type="button"
											onClick={resetRangeForm}
											className="rounded-[30px] border border-white/30 px-4 py-[5px] font-['Jersey_25'] text-[1rem] tracking-[0.03em] text-white transition hover:bg-white/10"
										>
											Cancel Edit
										</button>
									) : null}

									{sortedRanges.length > 1 ? (
										<button
											type="button"
											onClick={() => setShowAllRanges((prev) => !prev)}
											className="rounded-[30px] border border-white/20 px-4 py-[5px] font-['Jersey_25'] text-[1rem] tracking-[0.03em] text-white/90 transition hover:bg-white/10"
										>
											{showAllRanges ? "Hide List ▲" : "See All ▼"}
										</button>
									) : null}

									{showAllRanges ? (
										<div className="absolute top-[calc(100%+8px)] left-0 z-[25] w-full rounded-xl border border-[#6366F1] bg-[#1e2a50] p-2 shadow-[0_16px_32px_rgba(0,0,0,0.35)]">
											<div className="max-h-[260px] space-y-2 overflow-y-auto pr-1">
												{sortedRanges.map((range) => (
													<div
														key={range.id}
														className="flex flex-col gap-2 rounded-lg border border-white/10 bg-[rgba(0,0,0,0.18)] p-2 sm:flex-row sm:items-center sm:justify-between"
													>
														<div>
															<p className="font-['Jersey_25'] text-[1.05rem] leading-none text-white">{range.name}</p>
															<p className="mt-1 text-[0.83rem] text-white/70">
																{formatIsoDate(range.startDate)} to {formatIsoDate(range.endDate)}
															</p>
														</div>

														<div className="flex gap-2">
															<button
																type="button"
																onClick={() => handleEditRange(range.id)}
																className="rounded-lg border border-[#7dd3fc]/70 px-3 py-[2px] font-['Jersey_25'] text-[0.92rem] text-[#d9f2ff] transition hover:bg-[#0ea5e9]/20"
															>
																Edit
															</button>
															<button
																type="button"
																onClick={() => handleDeleteRange(range.id)}
																className="rounded-lg border border-[#f87171] px-3 py-[2px] font-['Jersey_25'] text-[0.92rem] text-[#fecaca] transition hover:bg-[rgba(239,68,68,0.20)]"
															>
																Delete
															</button>
														</div>
													</div>
												))}
											</div>
										</div>
									) : null}
								</div>

								<div className="mt-2 grid gap-2">
									{nearestRange ? (
										<div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-[rgba(0,0,0,0.18)] p-3 sm:flex-row sm:items-center sm:justify-between">
											<div>
												<p className="font-['Jersey_25'] text-[1.15rem] leading-none text-white">{nearestRange.name}</p>
												<p className="mt-1 text-sm text-white/70">
													{formatIsoDate(nearestRange.startDate)} to {formatIsoDate(nearestRange.endDate)}
												</p>
											</div>

											<div className="flex gap-2">
												<button
													type="button"
													onClick={() => handleEditRange(nearestRange.id)}
													className="rounded-lg border border-[#7dd3fc]/70 px-3 py-1 font-['Jersey_25'] text-[0.98rem] text-[#d9f2ff] transition hover:bg-[#0ea5e9]/20"
												>
													Edit
												</button>
												<button
													type="button"
													onClick={() => handleDeleteRange(nearestRange.id)}
													className="rounded-lg border border-[#f87171] px-3 py-1 font-['Jersey_25'] text-[0.98rem] text-[#fecaca] transition hover:bg-[rgba(239,68,68,0.20)]"
												>
													Delete
												</button>
											</div>
										</div>
									) : (
										<p className="text-sm text-white/65">No exam ranges yet. Add one above.</p>
									)}
								</div>
							</div>
						</section>
					</div>
				</div>
			</div>

			{isLogoutModalOpen ? (
				<div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
					<button
						type="button"
						onClick={() => setIsLogoutModalOpen(false)}
						className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
						aria-label="Close logout modal"
					/>

					<div className="relative w-full max-w-[420px] rounded-2xl border border-[#6366F1] bg-[linear-gradient(160deg,rgba(22,36,78,0.95),rgba(14,24,52,0.95))] p-6 shadow-[0_20px_48px_rgba(0,0,0,0.45)]">
						<h2 className="font-['Jersey_25'] text-[2rem] leading-none text-white">Log Out</h2>
						<p className="mt-3 text-sm text-white/75 sm:text-base">
							Are you sure you want to log out of your account?
						</p>

						<div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
							<button
								type="button"
								onClick={() => setIsLogoutModalOpen(false)}
								className="h-[44px] rounded-xl border border-white/30 px-4 font-['Jersey_25'] text-[1.1rem] tracking-[0.02em] text-white transition hover:bg-white/10"
							>
								Cancel
							</button>
							<button
								type="button"
								onClick={confirmLogout}
								className="h-[44px] rounded-xl border border-[#f43f5e] bg-[linear-gradient(90deg,#f43f5e,#ef4444)] px-4 font-['Jersey_25'] text-[1.1rem] tracking-[0.02em] text-white transition hover:brightness-110"
							>
								Log Out
							</button>
						</div>
					</div>
				</div>
			) : null}
		</div>
	)
}

export default ProfilePage
