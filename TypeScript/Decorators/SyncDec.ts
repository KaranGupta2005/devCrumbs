function logMethod(
    target: Function,
    context: ClassMethodDecoratorContext
) {
    const methodName = String(context.name);

    return function (this: unknown, ...args: unknown[]) {
        console.log(`Starting Method : ${methodName}`);

        const result = target.apply(this, args);

        console.log(`Finished Method : ${methodName}`);

        return result;
    };
}

// demonstration
interface User {
    id: number;
    name: string;
}

class UserService {

    @logMethod
    getUser(id: number): User {
        return {
            id,
            name: "Aman"
        };
    }
}

function run() {
    const userService = new UserService();
    const user = userService.getUser(3);
    console.log(`The user's name is ${user.name} with id ${user.id}`);
}

run();
