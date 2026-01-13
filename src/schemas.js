const zod = require('zod');

const signupSchema = zod.object({
    name: zod.
    string()
    .min(3)
    .refine((value) => value.includes(" "), {
        message: "Please enter your full name (first and last name)"}),
    email: zod.email(),
    password: zod.string().min(6),
    role: zod.enum(['creator', 'contestee'])
});

const loginSchema = zod.object({
    email: zod.email(),
    password: zod.string().min(6),
});

const contestSchema = zod.object({
    title: zod.string().min(5),
    description: zod.string().min(10),
    start_time: zod.string().refine((value) => !isNaN(Date.parse(value))),
    endTime: zod.string().refine((value) => !isNaN(Date.parse(value)))

})

module.exports = {
    signupSchema, loginSchema, contestSchema
}