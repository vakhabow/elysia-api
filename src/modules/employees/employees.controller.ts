import Elysia from "elysia";
import { data } from "../../db";

export const employeesController = new Elysia().get('employees', () => data.employees);