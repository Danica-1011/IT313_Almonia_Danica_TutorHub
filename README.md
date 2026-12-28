# TutorHub — Campus Peer Tutoring App

TutorHub is a React Native mobile application built with Expo, TypeScript, and Supabase that lets university students sign in, discover and filter peer tutoring sessions, book sessions with schedule-conflict detection, check in within 200 meters of the room, set local reminders, and manage their student profile photo.

## App Screenshots

| Login | Sessions | Session Details | My Bookings | Profile |
| :---: | :---: | :---: | :---: | :---: |
| <img src="./screenshots/LoginPage.jpg" width="160" /> | <img src="./screenshots/SessionsPage.jpg" width="160" /> | <img src="./screenshots/DetailsPage.jpg" width="160" /> | <img src="./screenshots/BookingsPage.jpg" width="160" /> | <img src="./screenshots/ProfilePage.jpg" width="160" /> |

## Features (User Perspective)
- **Account Authentication:** Register, sign in, and sign out with friendly validation errors and automatic session restoration across app restarts.
- **Browse, Search & Filter:** View upcoming tutoring sessions, search by subject or tutor (case-insensitive), filter with category chips (`All`, `Programming`, `Math`, `Science`, `Languages`, `Business`), and reset both with a `Clear` button.
- **Validated Modal Booking & Conflict Check:** Book a session using a 10-digit Student ID and 5+ character topic, with live schedule-conflict warnings when sessions overlap on the same day.
- **My Bookings Grouped by Weekday:** View personal bookings organized into weekday sections with live bottom-tab badge counts and booking cancellation.
- **200-Meter GPS Check-In:** Verify physical attendance within 200 meters of the tutoring room using the Haversine distance formula.
- **Local Session Reminders:** Schedule or cancel a local notification naming the session subject and room.
- **Profile Photo Management:** Choose a photo from the library or take one with the camera (square crop), persisted per user across restarts, with graceful permission handling (`Open Settings` when blocked).

## Tools & Libraries Used
- **Expo + TypeScript (`strict` mode):** Cross-platform React Native framework with strict static typing and `@/` path aliases.
- **React Navigation 7 (`native-stack` & `bottom-tabs`):** Manages typed screen navigation, bottom tabs, dynamic headers, and modal presentation (`React Navigation` approach).
- **Zustand + AsyncStorage (`persist`):** Stores and persists client UI preferences (`tutorhub:filter:v1` and `tutorhub:profile:v1`) across restarts using selector subscriptions.
- **TanStack Query (`@tanstack/react-query`):** Manages server state (`["sessions"]` and `["bookings", userId]`), loading/error/Retry states, pull-to-refresh, and cache invalidation on book/cancel/check-in mutations.
- **Supabase (Database, Auth & RLS):** Cloud PostgreSQL database with Row Level Security (`user_id = auth.uid()`) so each student only accesses their own bookings.
- **Expo Device APIs (`expo-image-picker`, `expo-location`, `expo-notifications`):** Handles camera/gallery photos, GPS coordinates for 200m check-in, and local notifications.
- **Jest (`jest-expo`) & React Native Testing Library:** Runs 11 automated unit, component, and mocked-service screen tests.
- **EAS Build:** Builds the standalone Android Preview `.apk` with custom app icons, splash screen, and cloud environment variables.

## Navigation Structure & Route Params
Built using **React Navigation 7**:
- **`RootNavigator`:** Observes `useAuth()` — renders `SplashScreen` while restoring the session, `AuthStack` (`Login`, `Register`) when signed out, or the signed-in Native Stack when authenticated (no manual navigation between Auth and App).
- **`AppTabs` (Bottom Tabs inside `MainTabs`):**
  - `Sessions`: `undefined`
  - `MyBookings`: `undefined` (displays live booking count badge, hidden at `0`)
  - `Profile`: `undefined`
- **Root Stack Screens above Tabs:**
  - `SessionDetails`: `{ sessionId: number }` (passes only the numeric ID; header title dynamically matches the session subject)
  - `BookSession`: `{ sessionId: number }` (opens with `presentation: "modal"`)

## State Architecture — Where State Lives & Why
1. **Auth State (`AuthContext`):** Shares `session` and `loading` globally from `supabase.auth` so `RootNavigator` and hooks react automatically to sign-in, sign-out, and session restoration.
2. **Client Filter & Profile Photo State (`Zustand` + `AsyncStorage`):** Search text, active category chip, and local profile photo URIs belong on the device rather than the database; Zustand selectors avoid unnecessary re-renders and `persist` restores them on relaunch.
3. **Server State (`TanStack Query`):** Tutoring sessions and student bookings live in Supabase; TanStack Query handles caching (`staleTime`), background refetching, loading/error views, and automatic UI updates via `invalidateQueries` after mutations.

## Innovation Features (Section 6)
- **F21 — Schedule Conflict Check (`hasConflict`):** Pure function in `src/utils/hasConflict.ts` that converts `HH:MM` strings into minutes and checks `candidate.day === booked.day && candStart < bookedEnd && candEnd > bookedStart`. Sessions that merely touch (e.g., `15:00–16:30` and `16:30–18:00`) do not conflict. Conflicting unbooked sessions show a `Conflict` badge on the list and a `Schedule conflict` warning banner with a `Book anyway` button on the booking modal.
- **F22 — My Bookings `SectionList` Grouped by Weekday:** Enhancement in `src/screens/MyBookingsScreen.tsx` that groups a student's booked sessions into weekday sections (`Monday` through `Saturday`) in chronological weekday order so students can scan their weekly tutoring schedule at a glance.

## Debugging Story (4 Steps)
1. **Reproduce:** After signing in and opening the `Sessions` tab, the screen displayed our `StatusView` error message (`"Could not load tutoring sessions."`) even after creating the `sessions` table, inserting the 8 rows, and adding the `SELECT` Row Level Security policy in Supabase.
2. **Locate:** I temporarily logged `error.code` and `error.message` inside `src/services/sessionsApi.ts`, tapped `Retry`, and observed PostgreSQL error `[42501]: permission denied for table sessions`.
3. **Explain:** Enabling Row Level Security and adding a `CREATE POLICY` statement defines row-level filtering rules, but PostgreSQL still checks table-level role privileges first. Because the tables were recreated in raw SQL, the `anon` and `authenticated` roles lacked explicit `GRANT` privileges on `public.sessions`, `public.bookings`, and their identity sequences.
4. **Fix:** I added explicit `GRANT USAGE ON SCHEMA public`, `GRANT SELECT ON TABLE public.sessions TO anon, authenticated`, `GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.bookings TO authenticated`, and sequence `GRANT` statements to `supabase/schema.sql` and executed them in the Supabase SQL Editor, immediately resolving the `[42501]` error.

## How to Run Locally
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your Supabase project URL and public anon key:
   ```bash
   cp .env.example .env
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. **Demo Account for Testing:**
   - **Email:** `demo.student@ustp.edu.ph`
   - **Password:** `TutorHub123`

## How to Run Tests & Type Check
```bash
npm test
npx tsc --noEmit
```

## EAS Android Preview Build (APK)
- **Preview Build Link:** https://expo.dev/accounts/almonia_2005/projects/tutorhub/builds/268d994d-f6b3-4877-85f3-030c6e68a0d1