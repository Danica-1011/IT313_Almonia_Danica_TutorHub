import React from "react";
import { render, screen } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SessionsScreen from "@/screens/SessionsScreen";
import * as sessionsApi from "@/services/sessionsApi";
import { SessionsTabProps } from "@/navigation/types";
import { TutorSession } from "@/types/tutoring";

jest.setTimeout(15000);

jest.mock("@react-native-async-storage/async-storage", () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(() => Promise.resolve(null)),
    setItem: jest.fn(() => Promise.resolve()),
    removeItem: jest.fn(() => Promise.resolve()),
  },
}));

jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({ session: null, loading: false }),
}));

jest.mock("@/services/sessionsApi", () => ({
  getSessions: jest.fn(),
}));

jest.mock("@/services/bookingsApi", () => ({
  getBookings: jest.fn(() => Promise.resolve([])),
  createBooking: jest.fn(),
  deleteBooking: jest.fn(),
  checkInBooking: jest.fn(),
}));

const mockedGetSessions = jest.mocked(sessionsApi.getSessions);

const fakeSessions: TutorSession[] = [
  {
    id: 1,
    subject: "Data Structures",
    tutor: "Ana Cruz, BSIT 4",
    category: "Programming",
    description: "Linked lists and stacks.",
    day: "Mon",
    start_time: "15:00",
    end_time: "16:30",
    room: "ICT Building, Lab 2",
    lat: 8.4542,
    lng: 124.6319,
    seats: 5,
    color: "#2563EB",
  },
];

async function renderWithQuery() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });

  const nav = {
    navigate: jest.fn(),
  } as unknown as SessionsTabProps["navigation"];
  const route = {
    key: "Sessions",
    name: "Sessions",
  } as SessionsTabProps["route"];

  return render(
    <QueryClientProvider client={client}>
      <SessionsScreen navigation={nav} route={route} />
    </QueryClientProvider>
  );
}

describe("SessionsScreen", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders loaded sessions from the mocked service", async () => {
    mockedGetSessions.mockResolvedValueOnce(fakeSessions);
    await renderWithQuery();

    expect(await screen.findByText("Data Structures")).toBeTruthy();
    expect(screen.getByText("1 session this week")).toBeTruthy();
  });

  it("renders the error view with Retry button when the service throws", async () => {
    mockedGetSessions.mockRejectedValueOnce(
      new Error("Could not load tutoring sessions.")
    );
    await renderWithQuery();

    expect(
      await screen.findByText("Could not load tutoring sessions.")
    ).toBeTruthy();
    expect(screen.getByText("Retry")).toBeTruthy();
  });
});