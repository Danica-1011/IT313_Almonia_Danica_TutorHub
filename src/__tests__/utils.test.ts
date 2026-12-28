import { filterSessions } from "@/utils/filterSessions";
import { hasConflict } from "@/utils/hasConflict";
import { distanceM } from "@/utils/distance";
import { TutorSession } from "@/types/tutoring";

const sampleSessions: TutorSession[] = [
  {
    id: 1,
    subject: "Data Structures",
    tutor: "Ana Cruz, BSIT 4",
    category: "Programming",
    description: "Linked lists and trees.",
    day: "Mon",
    start_time: "15:00",
    end_time: "16:30",
    room: "ICT Lab 2",
    lat: 8.4542,
    lng: 124.6319,
    seats: 5,
    color: "#2563EB",
  },
  {
    id: 2,
    subject: "Calculus 1",
    tutor: "Miguel Santos, BSCE 3",
    category: "Math",
    description: "Limits and derivatives.",
    day: "Mon",
    start_time: "15:30",
    end_time: "17:00",
    room: "Science 201",
    lat: 8.4549,
    lng: 124.6325,
    seats: 8,
    color: "#7C3AED",
  },
  {
    id: 3,
    subject: "Web Development",
    tutor: "Lea Ramos, BSIT 3",
    category: "Programming",
    description: "HTML, CSS, JS.",
    day: "Mon",
    start_time: "16:30",
    end_time: "18:00",
    room: "ICT Lab 1",
    lat: 8.4542,
    lng: 124.6319,
    seats: 6,
    color: "#0891B2",
  },
  {
    id: 4,
    subject: "General Physics",
    tutor: "Carlo Reyes, BSEE 4",
    category: "Science",
    description: "Kinematics and forces.",
    day: "Wed",
    start_time: "15:00",
    end_time: "16:30",
    room: "Science 105",
    lat: 8.4549,
    lng: 124.6325,
    seats: 4,
    color: "#16A34A",
  },
];

describe("filterSessions", () => {
  it("matches subject or tutor regardless of letter case", () => {
    expect(filterSessions(sampleSessions, "ANA", "All")).toHaveLength(1);
    expect(filterSessions(sampleSessions, "calculus", "All")[0].id).toBe(2);
  });

  it("combines search query and selected category", () => {
    const res = filterSessions(sampleSessions, "a", "Programming");
    expect(res.map((s) => s.id)).toEqual([1, 3]);
  });
});

describe("hasConflict", () => {
  it("returns the conflicting session when same day and times overlap", () => {
    const conflict = hasConflict(sampleSessions[1], [sampleSessions[0]]);
    expect(conflict?.id).toBe(1);
  });

  it("returns null when session times only touch (16:30 end and 16:30 start)", () => {
    const conflict = hasConflict(sampleSessions[2], [sampleSessions[0]]);
    expect(conflict).toBeNull();
  });

  it("returns null when sessions are on different days", () => {
    const conflict = hasConflict(sampleSessions[3], [sampleSessions[0]]);
    expect(conflict).toBeNull();
  });

  it("returns null when bookedSessions list is empty", () => {
    expect(hasConflict(sampleSessions[0], [])).toBeNull();
  });
});

describe("distanceM", () => {
  it("calculates 0m for identical points and accurate meters nearby", () => {
    expect(distanceM(8.4542, 124.6319, 8.4542, 124.6319)).toBe(0);
    const nearby = distanceM(8.4542, 124.6319, 8.4551, 124.6319);
    expect(nearby).toBeGreaterThan(90);
    expect(nearby).toBeLessThan(120);
  });
});