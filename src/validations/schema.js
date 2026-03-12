import { z } from "zod"
import bcrypt from "bcrypt"

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileRegex = /^[0-9]{10,15}$/

const identityKey = value => emailRegex.test(value) ? "email" : "mobile"

export const registerSchema = z.object({
    identity: z.string().min(2, "Must have more than 2 characters")
        .refine(value => emailRegex.test(value) || mobileRegex.test(value), "email or mobile-phone is require"),
    firstName: z.string().min(2, "first name is required"),
    lastName: z.string().min(2, "lastname is required"),
    password: z.string().min(4, "password must more than 4 characters"),
    confirmPassword: z.string().min(1, "confirm password is required")
}).refine(data => data.password === data.confirmPassword, { //refine นอก object เพราะต้องการอ้างถึง password & confirmPassword
    message: 'confirmPassword must match password',
    path: ['confirmPassword'] //ระบุเจ้าภาพว่าผิดที่จุดไหน
}).transform(async data => ({
    [identityKey(data.identity)]: data.identity,
    firstName: data.firstName,
    lastName: data.lastName,
    password: await bcrypt.hash(data.password, 8)
}))


// .transform(async data => {
//     // console.log('in transform:', data)
//     const output = {
//         [identityKey(data.identity)]: data.identity,
//         firstName: data.firstName,
//         lastName: data.lastName,
//         password: await bcrypt.hash(data.password, 8)

//     }
//     return output
// })

// const testUser = {
//     identity: "andy@ggg.mail",
//     firstName: "andy",
//     lastName: "cc22",
//     password: "123456",
//     confirmPassword: "123456"
// }

// try {
//     const result = registerSchema.parse(testUser)
//     console.log(result)
// }catch (err) {
//     console.log("Validation Error!!!")
//     console.log(err.flatten())
// }


export const loginSchema = z.object({
  identity: z.string().min(2, "Email or phone-number require")
     .refine(value => emailRegex.test(value) || mobileRegex.test(value), {
        message: "identity must be a valid email or mobile number"
     }),
  password: z.string().min(4, "password at least 4 characters")
}).transform(data => ({
     [identityKey(data.identity)]: data.identity,
     password: data.password
  })
)
