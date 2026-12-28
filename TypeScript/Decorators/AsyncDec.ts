function logAsyncMethod<This, Args extends any[], Return extends Promise<any>>(
    target: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext
) {
    const methodName = String(context.name);

    return async function (this: This, ...args: Args): Promise<Awaited<Return>> {
        console.log(`Started Method : ${methodName}`);

        try {
            const result = await target.apply(this, args);
            console.log(`Finished Method : ${methodName}`);
            return result;
        } catch (error) {
            console.error(`Error in Method : ${methodName}`, error);
            throw error;
        }
    };
}

// demonstration
interface User {
    id: number;
    name: string;
}

class UserService {

    @logAsyncMethod
    async getUser(id: number): Promise<User> {
        return {
            id,
            name: "Aman"
        };
    }
}

async function run() {
    const userService = new UserService();
    const user = await userService.getUser(3);
    console.log(`The user's name is ${user.name} with id ${user.id}`);
}

run();
