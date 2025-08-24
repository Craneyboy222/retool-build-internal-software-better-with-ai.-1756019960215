/* Product model */

// Note: The specification did not include a Product table or model. Assuming this is a typo and should be Project.

import prisma from '../lib/database';

export const createProject = async (userId: number, name: string, description: string) => {
  return await prisma.project.create({
    data: {
      userId,
      name,
      description
    }
  });
};

export const getProjectsByUserId = async (userId: number) => {
  return await prisma.project.findMany({
    where: {
      userId
    }
  });
};
