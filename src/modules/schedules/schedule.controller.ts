import Elysia from "elysia";
import { data } from "../../db";

export const scheduleController = new Elysia().get("/schedule", ({ query }) => {
    const { employeeIds, startDate, endDate } = query;

    if (!startDate || !endDate) {
        return new Response(JSON.stringify({ error: "Missing required query params" }))
    }

    const start = new Date(startDate)
    const end = new Date(endDate)
    const ids = employeeIds?.split(",").map(id => Number(id))

    const filtered = data.schedule
        .filter((s) => ids?.includes(s.employeeId))
        .map((s) => ({
            ...s,
            shifts: s.shifts.filter((shift) => {
                const min = new Date(shift.start)
                const max = new Date(shift.end)
                return min <= end && max >= start // пересечение диапазонов
            })
        }))
        .filter((s) => s.shifts.length > 0)

    return { data: filtered }
})