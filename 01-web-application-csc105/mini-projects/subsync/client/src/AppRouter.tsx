import type { Dispatch, SetStateAction } from "react";
import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"; // line 1: added useLocation here
import ProtectedRoute from "./middleware/ProtectedRoute";

import Navbar from "./components/Navbar";

import AddsubsPage from "./pages/AddsubsPage";
import EditProfilePage from "./pages/EditProfilePage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import SignupPage from "./pages/SignupPage";
import SplitpayPage from "./pages/SplitpayPage";
import SubscriptionsPage from "./pages/SubscriptionsPage";
import DefaultPage from "./pages/DefaultPage";
import type { AuthUser } from "./lib/api";
import {
  defaultProfile,
  getProfileStorageKey,
  PROFILE_STORAGE_KEY,
  profileFromAuthUser,
  type ExamRange,
  type ProfileState,
} from "./lib/profile";

export type ProfilePageProps = {
  profile: ProfileState;
  setProfile: Dispatch<SetStateAction<ProfileState>>;
};

const PROFILE_IMAGE_STORAGE_LIMIT = 500_000;

function normalizeStoredProfile(raw: unknown): ProfileState {
  const parsed = (raw && typeof raw === "object" ? raw : {}) as Partial<ProfileState>;

  const normalizedRanges = Array.isArray(parsed.examRanges)
    ? parsed.examRanges.filter(
        (range): range is ExamRange =>
          Boolean(
            range &&
              typeof range.id === "string" &&
              typeof range.name === "string" &&
              typeof range.startDate === "string" &&
              typeof range.endDate === "string"
          )
      )
    : [];

  if (normalizedRanges.length > 0) {
    return { ...defaultProfile, ...parsed, examRanges: normalizedRanges };
  }

  if (typeof parsed.examDate === "string" && parsed.examDate.trim() !== "") {
    const parts = parsed.examDate.split(" - ");
    if (parts.length === 3) {
      const legacyDay = parts[0].padStart(2, "0");
      const legacyMonth = parts[1].padStart(2, "0");
      const legacyYear = parts[2];
      const isoDate = `${legacyYear}-${legacyMonth}-${legacyDay}`;

      return {
        ...defaultProfile,
        ...parsed,
        examRanges: [
          {
            id: "legacy-exam-date",
            name: "Exam Date",
            startDate: isoDate,
            endDate: isoDate,
          },
        ],
      };
    }
  }

  return { ...defaultProfile, ...parsed, examRanges: [] };
}

function readStoredProfile(storageKey: string): ProfileState | null {
  try {
    const storedProfile = window.localStorage.getItem(storageKey);
    if (!storedProfile) {
      return null;
    }

    return normalizeStoredProfile(JSON.parse(storedProfile));
  } catch {
    return null;
  }
}

function AppLayout() {
  const location = useLocation();
  const [profile, setProfile] = useState<ProfileState>(() => {
    if (typeof window === "undefined") {
      return defaultProfile;
    }

    return readStoredProfile(PROFILE_STORAGE_KEY) ?? defaultProfile;
  });

  const syncProfileWithAuthUser = useCallback((user: AuthUser) => {
    const storedUserProfile =
      typeof window === "undefined" ? null : readStoredProfile(getProfileStorageKey(user.id));

    setProfile((currentProfile) =>
      profileFromAuthUser(user, storedUserProfile ?? currentProfile)
    );
  }, []);

  useEffect(() => {
    const profileToPersist: ProfileState = {
      ...profile,
      profileImage:
        profile.profileImage && profile.profileImage.length > PROFILE_IMAGE_STORAGE_LIMIT
          ? null
          : profile.profileImage,
    };

    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profileToPersist));
      if (profile.userId) {
        window.localStorage.setItem(getProfileStorageKey(profile.userId), JSON.stringify(profileToPersist));
      }
    } catch {
      // If storage is full, keep app running and store profile without image.
      try {
        const profileWithoutImage = { ...profileToPersist, profileImage: null };
        window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profileWithoutImage));
        if (profile.userId) {
          window.localStorage.setItem(getProfileStorageKey(profile.userId), JSON.stringify(profileWithoutImage));
        }
      } catch {
        // Ignore storage failures to avoid runtime crashes.
      }
    }
  }, [profile]);

  const hideNavbar = ["/", "/login", "/signup", "/profile" , "/edit-profile"].includes(location.pathname);
  const shouldAnimatePage = !hideNavbar;
  return (
    <>
      {!hideNavbar && <Navbar profileImage={profile.profileImage} />}
      <div key={shouldAnimatePage ? location.pathname : "static-page"} className={shouldAnimatePage ? "animate-fade-in-page" : ""}>
        <Routes>
          {/*Public routes*/}
          <Route path="/" element={<DefaultPage />} />
          <Route path="/login" element={<LoginPage onAuthenticated={syncProfileWithAuthUser} />} />
          <Route path="/signup" element={<SignupPage onAuthenticated={syncProfileWithAuthUser} />} />

          {/*Protected routes*/}
          <Route
            path="/home"
            element={
              <ProtectedRoute onAuthenticated={syncProfileWithAuthUser}>
                <HomePage preferredCurrency={profile.currency} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute onAuthenticated={syncProfileWithAuthUser}>
                <ProfilePage profile={profile} setProfile={setProfile} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-profile"
            element={
              <ProtectedRoute onAuthenticated={syncProfileWithAuthUser}>
                <EditProfilePage profile={profile} setProfile={setProfile} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-subscription"
            element={
              <ProtectedRoute onAuthenticated={syncProfileWithAuthUser}>
                <AddsubsPage profile={profile} setProfile={setProfile} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/split-pay"
            element={
              <ProtectedRoute onAuthenticated={syncProfileWithAuthUser}>
                <SplitpayPage preferredCurrency={profile.currency} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/subscriptions"
            element={
              <ProtectedRoute onAuthenticated={syncProfileWithAuthUser}>
                <SubscriptionsPage preferredCurrency={profile.currency} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-subscription/:id"
            element={
              <ProtectedRoute onAuthenticated={syncProfileWithAuthUser}>
                <AddsubsPage profile={profile} setProfile={setProfile} />
              </ProtectedRoute>
            }
          />

          <Route
              path="*"
              element={
                  <DefaultPage />
              }>
          </Route>
        </Routes>
      </div>
    </>
  );
}

function AppRouter() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default AppRouter;
