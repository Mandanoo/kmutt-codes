import type { ChangeEvent } from "react"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import type { ProfilePageProps } from "../AppRouter"
import Button from "../components/Button"
import { TextInput } from "../components/Input"
import { defaultProfile, getProfileStorageKey, PROFILE_STORAGE_KEY } from "../lib/profile"
import { updateUserRequest } from "../lib/api"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_PROFILE_IMAGE_SIZE = 3 * 1024 * 1024

function EditProfilePage({ profile, setProfile }: ProfilePageProps) {
	const navigate = useNavigate()
	const fileInputRef = useRef<HTMLInputElement | null>(null)
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
	const [isSaving, setIsSaving] = useState(false)
	const [saveError, setSaveError] = useState<string | null>(null)
	const emailIsValid = EMAIL_PATTERN.test(profile.email.trim())

	useEffect(() => {
		if (!isDeleteModalOpen) {
			return
		}

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsDeleteModalOpen(false)
			}
		}

		document.addEventListener("keydown", handleEscape)
		return () => document.removeEventListener("keydown", handleEscape)
	}, [isDeleteModalOpen])

	const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0]

		if (!file) return

		if (!file.type.startsWith("image/")) {
			window.alert("Please choose an image file.")
			event.target.value = ""
			return
		}

		if (file.size > MAX_PROFILE_IMAGE_SIZE) {
			window.alert("Image is too large. Please choose one under 3MB.")
			event.target.value = ""
			return
		}

		const reader = new FileReader()
		reader.onerror = () => {
			window.alert("Unable to read this image. Please try another file.")
		}
		reader.onload = () => {
			const nextImage = typeof reader.result === "string" ? reader.result : null
			if (!nextImage) return

			setProfile((current) => ({ ...current, profileImage: nextImage }))
		}

		reader.readAsDataURL(file)
		event.target.value = ""
	}

	const handleSave = async () => {
		if (!emailIsValid) return
		setSaveError(null)
		setIsSaving(true)
		try {
			const body: { displayName?: string; email?: string; password?: string; profileImage?: string | null } = {
				displayName: profile.displayName,
				email: profile.email,
				profileImage: profile.profileImage,
			}
			if (profile.password.trim().length > 0) {
				body.password = profile.password
			}
			const { user } = await updateUserRequest(body)
			setProfile((current) => ({
				...current,
				displayName: user.displayName,
				email: user.email,
				profileImage: user.profileImage ?? current.profileImage,
				password: "",
			}))
			navigate("/profile")
		} catch (err) {
			setSaveError(err instanceof Error ? err.message : "Failed to save profile.")
		} finally {
			setIsSaving(false)
		}
	}

	const handleDeleteAccount = () => {
		if (profile.userId) {
			window.localStorage.removeItem(getProfileStorageKey(profile.userId))
		}
		setProfile(defaultProfile)
		window.localStorage.removeItem(PROFILE_STORAGE_KEY)
		setIsDeleteModalOpen(false)
		navigate("/")
	}

	return (
		<div className="min-h-screen bg-[#1E3A5F] px-4 py-5 text-white sm:px-6 md:px-8">
			<div className="mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-[1180px] flex-col">
				<div className="mb-4 text-sm text-white/70">Edit Profile</div>

				<button
					type="button"
					onClick={() => navigate(-1)}
					className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B2236] text-lg leading-none text-white transition hover:bg-[#242c46]"
					aria-label="Go back"
				>
					‹
				</button>

				<div className="flex flex-1 items-start justify-center pt-8 sm:pt-12 md:pt-16 lg:pt-18">
					<div className="flex w-full max-w-[540px] flex-col items-center">
						<div className="relative">
							<input
								ref={fileInputRef}
								type="file"
								accept="image/*"
								onChange={handleImageChange}
								className="hidden"
							/>

							<div className="h-[210px] w-[210px] overflow-hidden rounded-full border-[3px] border-[#2DE2D0] bg-white sm:h-[220px] sm:w-[220px] md:h-[228px] md:w-[228px] lg:h-[230px] lg:w-[230px]">
								{profile.profileImage ? (
									<img src={profile.profileImage} alt="Profile" className="h-full w-full object-cover" />
								) : null}
							</div>

							<button
								type="button"
								onClick={() => fileInputRef.current?.click()}
								className="absolute right-2 bottom-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6366F1] text-[#1B2236] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition hover:bg-[#7377ff]"
								aria-label="Edit profile picture"
							>
								<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
									<path d="M3 21h4l11-11a2 2 0 0 0-4-4L3 17v4Z" />
									<path d="m14 6 4 4" />
								</svg>
							</button>
						</div>

						<form
							className="flex w-full flex-col items-center"
							onSubmit={(event) => {
								event.preventDefault()
								void handleSave()
							}}
						>
							<div className="mt-10 flex w-full flex-col items-center gap-6">
								<div className="w-full max-w-[520px]">
									<TextInput
										label="Display Name"
										value={profile.displayName}
										onChange={(value) => setProfile((current) => ({ ...current, displayName: value }))}
										type="text"
									/>
								</div>

								<div className="w-full max-w-[520px]">
									<TextInput
										label="Email Address"
										value={profile.email}
										onChange={(value) => setProfile((current) => ({ ...current, email: value }))}
										type="email"
										hasError={profile.email.trim().length > 0 && !emailIsValid}
									/>
									{profile.email.trim().length > 0 && !emailIsValid ? (
										<p className="mt-2 font-['Jersey_25'] text-lg text-[#FF8E8E]">
											Please enter a valid email address.
										</p>
									) : null}
								{saveError ? (
									<p className="mt-2 font-['Jersey_25'] text-lg text-[#FF8E8E]">{saveError}</p>
								) : null}
								</div>

								<div className="w-full max-w-[520px]">
									<TextInput
										label="Password"
										value={profile.password}
										onChange={(value) => setProfile((current) => ({ ...current, password: value }))}
										type="password"
									/>
								</div>
							</div>

							<div className="mt-8 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:items-center">
								<Button
									type="button"
									variant="gradient"
									onClick={() => setIsDeleteModalOpen(true)}
									className="[background:linear-gradient(to_right,#7f1d1d_17%,#b91c1c_59%,#7f1d1d_100%)_padding-box,linear-gradient(to_right,#fca5a5,#f43f5e)_border-box] hover:[background:linear-gradient(to_right,#991b1b_17%,#dc2626_59%,#991b1b_100%)_padding-box,linear-gradient(to_right,#fecaca,#fb7185)_border-box]"
								>
									DELETE ACCOUNT
								</Button>

								<Button
									type="submit"
									variant="gradient"
									disabled={!emailIsValid || isSaving}
									style={!emailIsValid || isSaving ? { opacity: 0.55, cursor: "not-allowed" } : undefined}
								>
									{isSaving ? "SAVING..." : "SAVE"}
								</Button>
							</div>
						</form>
					</div>
				</div>
			</div>

			{isDeleteModalOpen ? (
				<div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
					<button
						type="button"
						onClick={() => setIsDeleteModalOpen(false)}
						className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
						aria-label="Close delete account modal"
					/>

					<div className="relative w-full max-w-[460px] rounded-2xl border border-[#f43f5e] bg-[linear-gradient(160deg,rgba(62,21,33,0.95),rgba(42,15,24,0.95))] p-6 shadow-[0_20px_48px_rgba(0,0,0,0.45)]">
						<h2 className="font-['Jersey_25'] text-[2rem] leading-none text-white">Delete Account</h2>
						<p className="mt-3 text-sm text-[#fecaca] sm:text-base">
							This action is permanent. Are you sure you want to delete your account?
						</p>

						<div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
							<button
								type="button"
								onClick={() => setIsDeleteModalOpen(false)}
								className="h-[44px] rounded-xl border border-white/30 px-4 font-['Jersey_25'] text-[1.1rem] tracking-[0.02em] text-white transition hover:bg-white/10"
							>
								Cancel
							</button>
							<button
								type="button"
								onClick={handleDeleteAccount}
								className="h-[44px] rounded-xl border border-[#f43f5e] bg-[linear-gradient(90deg,#f43f5e,#ef4444)] px-4 font-['Jersey_25'] text-[1.1rem] tracking-[0.02em] text-white transition hover:brightness-110"
							>
								Yes, Delete
							</button>
						</div>
					</div>
				</div>
			) : null}
		</div>
	)
}

export default EditProfilePage
