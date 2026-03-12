import createHttpError from "http-errors"
import identityKeyUtil from "../utils/identity-key.util.js"
import {prisma} from "../lib/prisma.js"
import bcrypt from "bcrypt"

export async function register (req, res, next) {
    const {identity, firstName, lastName, password, confirmPassword} = req.body

    //validation
    if (!identity.trim() || !firstName.trim() || !lastName.trim() || !password.trim() || !confirmPassword.trim()) {
        return next(createHttpError[400]('fill all inputs'))
    }
    if (confirmPassword !== password) {
        return next(createHttpError[400]('check confirm-password'))
    }

    //check identity is email or mobile
    const identityKey = identityKeyUtil(identity)
    if(!identityKey) {
        return next(createHttpError[400]('Identity must be email or phone number'))
    }

    //find user for non-duplicate
    const foundUser = await prisma.user.findUnique({
        where: {[identityKey]: identity}
    })
    // console.log(foundUser)

    if (foundUser) {
        return next (createHttpError[409]("This user already register"))
    }

    const newUser = {
        [identityKey]: identity,
        password: await bcrypt.hash(password, 10),
        firstName: firstName,
        lastName: lastName
    }
    const result = await prisma.user.create({
        data: newUser
    })

    res.json({
        message: "Register successful",
        result: result
    })
}

export async function login (req, res, next) {
    res.json({
        msg: "Login Controller",
        body: req.body
    })
}

export async function getMe (req, res, next) {
    res.send("Getme Controller")
}