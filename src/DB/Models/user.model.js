import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";


export const UserModel = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [3, 50],
          msg: "name must be at least 3 characters"
        },
        notEmpty: true
      }
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: {
          msg: "Invalid email format"
        },
        notEmpty: true
      }
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password must be more than 6 characters");
          }
        }
      }
    },

    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user"
    }
  },
  {
    timestamps: true,
    tableName: "users",
    hooks: {
      beforeCreate(user) {
        if (user.name.length <= 2) {
          throw new Error("Name must be longer than 2 characters");
        }
      }
    }
  }
);