import { Hono } from "hono";
import type { TasksRepository } from "./tasks.repository";

export class TasksController {
    constructor(private readonly reposiory: TasksRepository) {}

    public routes(): Hono {
        return new Hono();
    }
}
