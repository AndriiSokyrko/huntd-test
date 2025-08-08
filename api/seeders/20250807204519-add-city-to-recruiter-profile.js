'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Обновим профиль с id = 1, поставим город, например "Kyiv"
    await queryInterface.bulkUpdate(
      'recruiter_profiles',
      { city: 'Kyiv' },
      { user_id: 774 }
    );
  },

  async down(queryInterface, Sequelize) {

    await queryInterface.bulkUpdate(
      'recruiter_profiles',
      { city: null },
      { user_id: 774 }
    );
  }
};
