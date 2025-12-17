import { Op } from "sequelize";
import ProjectMembersModel from "../models/ProjectMembersModel.js";
import ProjectModel from "../models/ProjectModel.js";
import UserModel from "../models/userModel.js";
export default class ProjectController {
  static async AllProjects(req, res) {
    try {
      const projects = await ProjectModel.findAll({
        include: [
          {
            model: UserModel,
            as: "creator",
            attributes: ["email"],
          },
          {
            model: UserModel,
            as: "members",
            attributes: ["id"],
            through: { attributes: [] },
          },
        ],
      });
      res.render("pages/projects/project", {
        showNavbar: true,
        pageCSS: "/css/project.css",
        projects,
      });
      //   res.json(projects)
    } catch (error) {
      console.error(error);
      res.status(500).send("Server Error");
    }
  }
  static AddProjectForm(req, res) {
    res.render("pages/projects/addProject", {
      showNavbar: true,
      pageCSS: "/css/addProject.css",
    });
  }
  static async AddProject(req, res) {
    try {
      const { name, description, creatorId } = req.body;
      const existingProject = await ProjectModel.findOne({ where: { name } });
      if (existingProject) {
        return res.status(400).json({ error: "Project name already exists" });
      }
      await ProjectModel.create({
        name,
        description,
        creatorId,
      });
      res.send({
        message: "Project created successfully",
      });
    } catch (error) {
      console.error(error);
      res.status(500).send("Server Error");
    }
  }

  static async DeleteProject(req, res) {
    try {
      const projectId = req.params.id;
      const deleted = await ProjectModel.destroy({
        where: { id: projectId },
      });

      if (deleted) {
        res.status(200).json({ message: "Project deleted successfully." });
      } else {
        res.status(404).json({ message: "Project not found." });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error." });
    }
  }
  static async DeleteAllproject(req, res) {
    try {
      await ProjectModel.destroy({
        where: {},
        truncate: true,
      });
      res.status(200).json({ message: "Project deleted successfully." });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error." });
    }
  }
  static async EditProjectForm(req, res) {
    try {
      const projectId = req.params.id;

      const project = await ProjectModel.findByPk(projectId, {
        include: {
          model: UserModel,
          as: "creator",
          attributes: ["email"],
        },
      });

      if (!project) {
        return res.status(404).send({ message: "Project not found" });
      }

      res.render("pages/projects/editProject", {
        showNavbar: true,
        pageCSS: "/css/addProject.css",
        project,
      });
    } catch (error) {
      console.error(error);
      res.status(500).send("Server Error");
    }
  }

  static async EditProject(req, res) {
    try {
      const projectId = req.params.id;
      const { name, description, email, role } = req.body;

      const project = await ProjectModel.findByPk(projectId);
      if (!project) {
        return res.status(404).send({ message: "No changes have been made." });
      }
      if (name === project.name && description === project.description) {
        return res.status(400).json({ error: "No changes have been made." });
      }
      if (name && name !== project.name) {
        const existingProject = await ProjectModel.findOne({
          where: {
            name,
            id: { [Op.ne]: projectId },
          },
        });

        if (existingProject) {
          return res
            .status(400)
            .json({ error: "A project with this name already exists." });
        }
      }
      if (name) project.name = name;
      if (description) project.description = description;

      await project.save();

      if (email) {
        const user = await UserModel.findOne({ where: { email } });
        if (!user) {
          return res.status(404).send("User not found");
        }

        const [member, created] = await ProjectMembersModel.findOrCreate({
          where: {
            project_id: projectId,
            user_id: user.id,
          },
          defaults: {
            role: role || "member",
          },
        });

        if (!created) {
          res.json({ message: "User is already a project member." });
        }
      }
      res.json({ message: "Project updated successfuly" });
      // return res.redirect(`/projects/edit/${projectId}`);
    } catch (error) {
      console.error(error);
      res.status(500).send("Server Error");
    }
  }

  // PROJECT MEMBERS CRUD

  static async CreateProjectMember(req, res) {
    try {
      const { email, role } = req.body;
      const projectId = req.params.id;

      const user = await UserModel.findOne({ where: { email } });
      if (!user) {
        return res.status(404).send("User not found");
      }

      const [member, created] = await ProjectMembersModel.findOrCreate({
        where: {
          user_id: user.id,
          project_id: projectId,
        },
        defaults: {
          role: role || "member",
        },
      });

      if (!created) {
        return res.status(409).send("User is already a member of this project");
      }

      return res.json("Member added");
    } catch (error) {
      console.error(error);
      return res.status(500).send("Server Error");
    }
  }

  static async GetAllProjectMembers(req, res) {
    try {
      const projectMembers = await ProjectMembersModel.findAll();
      res.json(projectMembers);
    } catch (error) {
      console.error(error);
      res.status(500).send("Server Error");
    }
  }
}
