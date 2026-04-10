import Elysia from "elysia";
import z from "zod/v4";
export const app = new Elysia({
    prefix: "/api"
})

.get("/getId/:id", async ( params ) => {
    return `Id is ${params.id}`;
}, {
    params: z.object({
        id: z.string(),
    })
})
.get("/getPrice/:price", async ( params ) => {
    return `Price is ${params.price}`;
}, {
    params: z.object({
        price: z.number()
    })
})
.get("/getEmail/:email", async ( params ) => {
    return `Email is ${params.email}`;
}, {
    params: z.object({
        email: z.string(),
    })
})
.get("/getPassword/:password", async ( params ) => {
    return `Password is ${params.password}`;
}, {
    params: z.object({
        password: z.number(),
    })
})

export const schemaObject = z.object({
    name: z.string({message: "Введите имя"})
    .min(3, "Имя минимум 3")
    .max(40, "Имя максимум 40"),
    price: z.number(),
    description: z.string(),
});
export const schemaRegistr = z.object({
    name: z.string({message: "Введите свое имя"}),
    email: z.string({message: "Введите email"}),
    password: z.number({message: "Введите пароль"}),
})
export const schemaAdress = z.object({
    city: z.string({message: "Введите свое город"}),
    street: z.string({message: "Введите свою улицу"}),
    house: z.number({message: "Введите свой дом"}),
})
export const schemaWork = z.object({
    profession: z.string({message: "Введите свою должность"}),
    pay: z.number({message: "Введите свою зарплату"}),
    exp: z.number({message: "Введите свой стаж"}),
})