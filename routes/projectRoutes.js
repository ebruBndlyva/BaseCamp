import express from "express";
import ProjectController from "../controllers/projectsController.js";

export const projectRouter = express.Router();

projectRouter.get("/", ProjectController.AllProjects);
projectRouter.get("/add", ProjectController.AddProjectForm);
projectRouter.post("/", ProjectController.AddProject);
projectRouter.get("/edit/:id", ProjectController.EditProjectForm);
projectRouter.put("/edit/:id", ProjectController.EditProject);
projectRouter.delete("/", ProjectController.DeleteAllproject);
projectRouter.delete("/:id", ProjectController.DeleteProject);

// project member
projectRouter.post(
  "/edit/:id/add-member",
  ProjectController.CreateProjectMember
);
projectRouter.get("/members", ProjectController.GetAllProjectMembers);
