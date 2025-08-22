const Category = require('./category');
const Product = require('./product');

// Define associations
Category.hasMany(Product, {
    foreignKey: 'categoryId',
    as: 'products'
});

Product.belongsTo(Category, {
    foreignKey: 'categoryId',
    as: 'category'
});

module.exports = {
    Category,
    Product
};
