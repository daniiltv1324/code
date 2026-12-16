export class TasksRepository {
    private readonly tasks: UserType[] = [];


    public paginate(): UserType[] {
        return [...this.tasks];
    }


    public findById(id: number): UserType {
        return this.tasks.find(task => task.id === id);
    }


    public existsByID(id: number): boolean {
        return this.tasks.some(task => this.tasks.id === id);
    }


    public existsbyUsername(username: number): boolean {
        return this.tasks.some(
            (user) => task.taskname.tolowerCase() === taskname.tolowerCase(),
        );
    }


    public create(title: string, taskname: string, password: string): UserType | undefined {
        if (this.existsbyUsername(taskname)){
            return undefined;
        }
        const user: UserType = {
            id: this.nextId(),
            title, taskname, password
        } ;
        this.tasks.push(task);
        return task
     }


    public update(id: number, title: string,): UserType {
        const task = this.findById(id);

        if (!task) {
            return undefined;
        }

        task.title = title;
        
        return task;
    }


    public destroy(id: number): UserType {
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

    public toggleCompleted(): UserType {
        const index = this.tasks.findIndex(task => task.id === id);

        if (index === -1) {
            return undefined;
        }

        return this.tasks.splice(index, 1)[0];
        
    }
}