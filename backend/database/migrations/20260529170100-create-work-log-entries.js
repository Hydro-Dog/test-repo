'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('work_log_entries', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      work_date: {
        allowNull: false,
        type: Sequelize.DATEONLY,
      },
      work_type_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'work_types',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      volume_amount: {
        allowNull: false,
        type: Sequelize.DOUBLE,
      },
      volume_unit: {
        allowNull: false,
        type: Sequelize.STRING(20),
      },
      performer_name: {
        allowNull: false,
        type: Sequelize.STRING(255),
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });

    await queryInterface.addIndex('work_log_entries', ['work_date'], {
      name: 'work_log_entries_work_date_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeIndex(
      'work_log_entries',
      'work_log_entries_work_date_idx',
    );
    await queryInterface.dropTable('work_log_entries');
  },
};

