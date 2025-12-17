import ProjectModel from "./ProjectModel.js";
import ProjectMembersModel from "./ProjectMembersModel.js";
import UserModel from "./userModel.js";
ProjectModel.belongsToMany(UserModel, {
  through: ProjectMembersModel,
  foreignKey: "project_id",
  otherKey: "user_id",
  as: "members",
});

UserModel.belongsToMany(ProjectModel, {
  through: ProjectMembersModel,
  foreignKey: "user_id",
  otherKey: "project_id",
  as: "projects",
});


export { ProjectModel, UserModel, ProjectMembersModel };
