import type { AuthUser } from "./api"

export type ExamRange = {
	id: string
	name: string
	startDate: string
	endDate: string
}

export type ProfileState = {
	userId?: number
	displayName: string
	email: string
	password: string
	examDate: string
	examRanges: ExamRange[]
	profileImage: string | null
	currency: string
}

export const PROFILE_STORAGE_KEY = "subsync:profile"
export const PROFILE_STORAGE_KEY_PREFIX = `${PROFILE_STORAGE_KEY}:user:`

export function getProfileStorageKey(userId: number): string {
	return `${PROFILE_STORAGE_KEY_PREFIX}${userId}`
}

export const defaultProfile: ProfileState = {
	displayName: "Team SAFF",
	email: "teamsaffucated@gmail.com",
	password: "xxxxxxxxxx",
	examDate: "",
	examRanges: [],
	profileImage: null,
	currency: "THB",
}

export function profileFromAuthUser(user: AuthUser, currentProfile: ProfileState = defaultProfile): ProfileState {
	const keepLocalProfileFields = currentProfile.userId === user.id || currentProfile.email === user.email
	const baseProfile = keepLocalProfileFields ? currentProfile : defaultProfile

	return {
		...baseProfile,
		userId: user.id,
		displayName: user.displayName,
		email: user.email,
		profileImage: user.profileImage ?? baseProfile.profileImage,
		password: "",
	}
}
