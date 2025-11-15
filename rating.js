const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Rating', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    store_id: { type: DataTypes.INTEGER, allowNull: false },
    rating: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    tableName: 'ratings',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['user_id','store_id'] }
    ]
  });
};
