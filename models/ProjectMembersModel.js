import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const ProjectMembersModel = sequelize.define(
  "project_members",
  {
    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    role: {
      type: DataTypes.STRING,
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["project_id", "user_id"],
      },
    ],
  }
);

export default ProjectMembersModel;
