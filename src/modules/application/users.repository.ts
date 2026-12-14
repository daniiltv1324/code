import { useTransition } from "hono/jsx";
import { UserType } from "./type.types";

export class UserRespository {
    private readonly users: UserType[] { }

    public paginate(): UserType[] { };

    public findById(id: number): UserType{}

    public exestByID(id: number): boolen{}

    public exestbyUsername(username: number): boolen{}

    public create(title: string, username: string, password: string): UserType | undefined {
        
    }
}