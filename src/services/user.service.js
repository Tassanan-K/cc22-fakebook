import { prisma } from "../lib/prisma.js"

export async function getUserby (field, value) {
    return await prisma.user.findFirst({
        where: {[field]: value}
    })
}

export async function createUser(data){
    return await prisma.user.create({data: data})
}
// getUserby('id', 3).then(console.log)