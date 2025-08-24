/* Seeding configuration */
import { Seeder } from 'sequelize-cli';

const seedFunction = async () => {
  // Add seed logic here
};

const seeder: Seeder = {
  up: seedFunction,
  down: async () => {
    // Add logic to revert seeds
  }
};

export default seeder;