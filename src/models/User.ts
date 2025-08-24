/* User model */

import prisma from '../lib/database';

export const createUser = async (name: string, email: string, role: string) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      role
    }
  });
};

export const getUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: {
      email
    }
  });
};
