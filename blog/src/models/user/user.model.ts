import { prisma } from "@/models/prisma"

export const userModel = {
  findByName(name: string) {
    return prisma.user.findUnique({ where: { name } })
  },
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } })
  },
  saveOtp(email: string, otp: string, otpExpires: Date) {
    return prisma.user.update({
      where: { email },
      data: { otp, otpExpires },
    })
  },
  updatePassword(email: string, password: string) {
    return prisma.user.update({
      where: { email },
      data: { password, otp: null, otpExpires: null },
    })
  },
}