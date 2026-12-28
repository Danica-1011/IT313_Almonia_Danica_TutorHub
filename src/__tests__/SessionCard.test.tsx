import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import SessionCard from "@/components/SessionCard";
import { TutorSession } from "@/types/tutoring";

const mockSession: TutorSession = {
  id: 1,
  subject: "Data Structures",
  tutor: "Ana Cruz, BSIT 4",
  category: "Programming",
  description: "Linked lists, stacks, queues, and trees.",
  day: "Mon",
  start_time: "15:00",
  end_time: "16:30",
  room: "ICT Building, Lab 2",
  lat: 8.4542,
  lng: 124.6319,
  seats: 5,
  color: "#2563EB",
};

describe("SessionCard", () => {
  it("renders session details, shows Booked badge, and fires onPress with id", async () => {
    const handlePress = jest.fn();
    await render(
      <SessionCard session={mockSession} booked={true} onPress={handlePress} />
    );

    expect(screen.getByText("Data Structures")).toBeTruthy();
    expect(screen.getByText("D")).toBeTruthy();
    expect(screen.getByText("Booked")).toBeTruthy();

    await fireEvent.press(screen.getByText("Data Structures"));
    expect(handlePress).toHaveBeenCalledWith(1);
  });

  it("hides Booked badge when unbooked and shows Conflict badge when conflicting", async () => {
    await render(
      <SessionCard
        session={mockSession}
        booked={false}
        conflict={true}
        onPress={jest.fn()}
      />
    );

    expect(screen.queryByText("Booked")).toBeNull();
    expect(screen.getByText("Conflict")).toBeTruthy();
  });
});