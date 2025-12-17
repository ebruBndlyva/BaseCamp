import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import UserModel from "./userModel.js";

const ProjectModel = sequelize.define("Project", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  creatorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

// Association for creator
ProjectModel.belongsTo(UserModel, { as: "creator", foreignKey: "creatorId" });
UserModel.hasMany(ProjectModel, { foreignKey: "creatorId" });

export default ProjectModel;
