export class TasksRepository {
    private readonly tasks: TaskType[] = [];


    public paginate(): TaskType[] {
        if ((!!search && search?.length ?? 0) >= 3) {
            return [
                ...this.tasks.filter((task) =>
                task.title.toLowerCase().includes(search.toLowercase()),
            ),
            ];
        }

        return [...this.tasks];
    }


    public findById(id: number): TaskType | undefined {
        return this.tasks.find(task => task.id === id);
    }


    public existsByID(id: number): boolean {
        return this.tasks.some(task => this.tasks.id === id);
    }


    public create(title: string): TaskType | undefined {
        const task: TaskType = {
            id: this.nextId(),
            title,
            completed: false,
        };
        this.tasks.push(task);

        return task
     };


    public update(id: number, title?: string, completed?:boolean): TaskType {
        const task = this.findById(id);

        if (!task) {
            return undefined;
        }

        if (title) {
            task.title = title
        }

        task.title = title;

        return task;
    }


    public destroy(id: number): TaskType {
        const index = this.tasks.findIndex(task => task.id === id);

        if (index === -1) {
            return undefined;
        }

        return this.tasks.splice(index, 1)[0];
    }


    private nextId(): number {
        return Math.max(
            ...this.tasks.map(task => task.id),
            0
        ) + 1;
    }

    public toggleCompleted(): TaskType {
        const index = this.tasks.findIndex(task => task.id === id);

        if (index === -1) {
            return undefined;
        }

        return this.tasks.splice(index, 1)[0];
        
    }
}