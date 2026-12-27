import { useState, useEffect, useCallback } from "react";
import { TutorSession } from "@/types/tutoring";
import { getSessions } from "@/services/sessionsApi";

export function useSessions() {
    const [sessions, setSessions] = useState<TutorSession[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const refetch = useCallback(async () => {
        setIsLoading(true);
        const data = await getSessions();
        setSessions(data);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { sessions, isLoading, refetch };
}
