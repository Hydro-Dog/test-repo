'use strict';

const defaultWorkTypes = [
  'Возведение стен',
  'Монтаж сантехники',
  'Монтаж электрики',
  'Заливка пола',
  'Монтаж дверей',
  'Отделка стен',
];

module.exports = {
  async up(queryInterface) {
    const timestamp = new Date();

    await queryInterface.bulkInsert(
      'work_types',
      defaultWorkTypes.map((name) => ({
        name,
        created_at: timestamp,
        updated_at: timestamp,
      })),
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('work_types', {
      name: defaultWorkTypes,
    });
  },
};

