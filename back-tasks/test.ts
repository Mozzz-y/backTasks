import { schemaObject } from "@/server/api";

const result = schemaObject.parse({
    name: "ckkdsfsd",
    price: 123,
    description: "ddsds",
});
console.log(result);