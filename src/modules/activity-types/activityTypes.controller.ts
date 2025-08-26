import Elysia from "elysia";
import { data } from "../../db";

export const activityTypesController = new Elysia().get("/dictionaries/activity-types", () => data.activityTypes);