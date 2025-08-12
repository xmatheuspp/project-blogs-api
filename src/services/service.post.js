const Sequelize = require('sequelize');
const { BlogPost, PostCategory, Category, User } = require('../models');
const config = require('../config/config');

const sequelize = new Sequelize(config[process.env.NODE_ENV || 'test']);
const createPost = async (body, user) => {
  const postTransaction = await sequelize.transaction(async (t) => {
    const allCategory = await Category.findAll();
    const allCategoryIdExist = allCategory.some((el) => body.categoryIds.includes(el.id));
    if (!allCategoryIdExist) {
      const err = { status: 400, message: '"categoryIds" not found' };
      throw err;
    }
    const post = await BlogPost.create({ ...body, userId: user.id }, { transaction: t });
    await Promise.all(body.categoryIds
      .map((id) => PostCategory.create({ postId: post.id, categoryId: id }, { transaction: t })));
    return post;
  });
  return postTransaction;
};
const getAll = async () => {
  const allCategory = await BlogPost.findAll(
    { include: [
      { model: User, as: 'user', attributes: { exclude: ['password'] } },
      { model: Category, as: 'categories', through: { attributes: [] } },
    ] },
  );
  return allCategory;
};
const getPostById = async (id) => {
  const post = await BlogPost.findByPk(id, {
    include: [
      { model: User, as: 'user', attributes: { exclude: ['password'] } },
      { model: Category, as: 'categories', through: { attributes: [] } },
    ], 
  });
  if (!post) {
    const err = { status: 404, message: 'Post does not exist' };
    throw err;
  }
  return post;
};
const updatePostById = async (req) => {
  const { body, user } = req;
  const { id } = req.params;
  const autorized = user.id === Number(id);
  if (!autorized) {
    const err = { status: 401, message: 'Unauthorized user' };
    throw err;
  }
  await BlogPost.update({ ...body }, { where: { id: user.id } });
  const post = await BlogPost.findByPk(id, {
    include: [
      { model: User, as: 'user', attributes: { exclude: ['password'] } },
      { model: Category, as: 'categories', through: { attributes: [] } },
    ], 
  });
  return post;
};
module.exports = { createPost, getAll, getPostById, updatePostById };