'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('posts_categories', {
      post_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'blog_posts',
          key: 'id',
        },
        primaryKey: true,
        onDelete: 'CASCADE',
      },
      category_id: {
        type: Sequelize.INTEGER,
        references: {
          key: 'id',
          model: 'categories',
        },
        primaryKey: true,
        onDelete: 'CASCADE',
      },

    }

    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('posts_categories');
  }
};
