import createHttpError from "http-errors"
import {prisma} from "../lib/prisma.js"
import { loginSchema, registerSchema } from "../validations/schema.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import {createUser, getUserby } from "../services/user.service.js"


export async function register (req, res, next) {

    //validation
   const data = await registerSchema.parseAsync(req.body)
   console.log('data',data)

    //check identity is email or mobile
    const identityKey = data.email ? "email" : "mobile"

    //find user for non-duplicate
    // const foundUser = await prisma.user.findUnique({
    //     where: {[identityKey]: data[identityKey]}
    // })
    const foundUser = await getUserby(identityKey, data[identityKey])
    // console.log(foundUser)

    if (foundUser) {
        return next (createHttpError[409]("This user already register"))
    }

    const createdUser = await createUser (data)

    const userInfo = {
        id: createdUser.id,
        [identityKey]: data[identityKey],
        firstName: createdUser.firstName,
        lastName: createdUser.lastName
    }

    res.json({
        message: "Register successful",
        user: userInfo
    })
}

export async function login (req, res, next) {
    //validation
    const data = loginSchema.parse(req.body)
    const identityKey = data.email ? "email" : "mobile"

    //find user in DB
    const foundUser = await prisma.user.findFirst({
        where: {[identityKey]: data[identityKey]}
    })
    if(!foundUser) {
        return next(createHttpError[401]("Invalid login 1"))
    }

    //check password
    let pwOk = await bcrypt.compare(data.password, foundUser.password)
    if (!pwOk) {
        return next(createHttpError[401]("Invalid login 2"))
    }

    //create token
    const payload = { id: foundUser.id}
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        algorithm: 'HS256',
        expiresIn: '15d'
    })

    //rip password, createdAt, updatedAt
    const {password, createdAt, updatedAt, ...userInfo} = foundUser


    res.json({
        message: "Login Successful",
        token: token,
        user: userInfo
    })
}

export async function getMe (req, res, next) {
    res.send("Getme Controller")
}