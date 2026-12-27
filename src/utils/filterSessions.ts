import { Category, TutorSession } from "../types/tutoring";

export type FilterSessions = Category | "All";

export function filterSessions(
    sessions: TutorSession[],
    query: string,
    category: FilterSessions
): TutorSession[] {
    const cleanQuery = query.trim().toLowerCase();

    return sessions.filter((session) => {
        const matchesCategory =
            category === "All" || session.category === category;

        const matchesQuery =
            cleanQuery === "" ||
            session.subject.toLowerCase().includes(cleanQuery) ||
            session.tutor.toLowerCase().includes(cleanQuery);

        return matchesCategory && matchesQuery;
    });
}