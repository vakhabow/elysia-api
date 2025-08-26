import Elysia from "elysia";
import cors from "@elysiajs/cors";
import { employeesController } from "./modules/employees/employees.controller";
import { activityTypesController } from "./modules/activity-types/activityTypes.controller";
import { scheduleController } from "./modules/schedules/schedule.controller";

const app = new Elysia();

app.use(cors({ origin: ["http://localhost:5173"] }))
    .use(employeesController)
    .use(activityTypesController)
    .use(scheduleController);


app.listen(3000);
