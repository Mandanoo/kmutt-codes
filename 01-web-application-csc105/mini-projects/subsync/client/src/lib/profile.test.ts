import assert from "node:assert/strict"
import test from "node:test"

import { defaultProfile, profileFromAuthUser } from "./profile"

test("profileFromAuthUser replaces stale stored identity after login as a different user", () => {
	const staleProfile = {
		...defaultProfile,
		displayName: "Layaun Phyo",
		email: "layaunphyo079@gmail.com",
		password: "xxxxxxxxxx",
		examRanges: [
			{
				id: "old-account-exam",
				name: "Old Account Exam",
				startDate: "2026-05-01",
				endDate: "2026-05-02",
			},
		],
		profileImage: "data:image/png;base64,old-account",
	}

	const nextProfile = profileFromAuthUser(
		{ id: 2, email: "test2@example.com", displayName: "Test Two" },
		staleProfile
	)

	assert.equal(nextProfile.email, "test2@example.com")
	assert.equal(nextProfile.userId, 2)
	assert.equal(nextProfile.displayName, "Test Two")
	assert.equal(nextProfile.password, "")
	assert.deepEqual(nextProfile.examRanges, [])
	assert.equal(nextProfile.profileImage, null)
})

test("profileFromAuthUser keeps editable local fields for the same authenticated user", () => {
	const currentProfile = {
		...defaultProfile,
		userId: 2,
		displayName: "Old Display",
		email: "test2@example.com",
		examRanges: [
			{
				id: "current-account-exam",
				name: "Current Account Exam",
				startDate: "2026-06-01",
				endDate: "2026-06-02",
			},
		],
		profileImage: "data:image/png;base64,current-account",
	}

	const nextProfile = profileFromAuthUser(
		{ id: 2, email: "test2@example.com", displayName: "Test Two" },
		currentProfile
	)

	assert.equal(nextProfile.email, "test2@example.com")
	assert.equal(nextProfile.userId, 2)
	assert.equal(nextProfile.displayName, "Test Two")
	assert.deepEqual(nextProfile.examRanges, currentProfile.examRanges)
	assert.equal(nextProfile.profileImage, currentProfile.profileImage)
})

test("profileFromAuthUser keeps local fields for the same user id after email changes", () => {
	const currentProfile = {
		...defaultProfile,
		userId: 2,
		displayName: "Old Display",
		email: "old-email@example.com",
		profileImage: "data:image/png;base64,current-account",
		currency: "USD",
	}

	const nextProfile = profileFromAuthUser(
		{ id: 2, email: "new-email@example.com", displayName: "New Display" },
		currentProfile
	)

	assert.equal(nextProfile.email, "new-email@example.com")
	assert.equal(nextProfile.userId, 2)
	assert.equal(nextProfile.displayName, "New Display")
	assert.equal(nextProfile.profileImage, currentProfile.profileImage)
	assert.equal(nextProfile.currency, currentProfile.currency)
})
