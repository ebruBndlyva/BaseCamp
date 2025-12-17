import path from "path";
import Sequelize from "sequelize";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DB = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "basecamp.sqlite"),
});
const queryInterface = DB.getQueryInterface();

// Column yoxdursa əlavə et
(async () => {
  const table = await queryInterface.describeTable("Projects");

  if (!table.creatorId) {
    await queryInterface.addColumn("Projects", "creatorId", {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
    console.log("creatorId column əlavə olundu ✅");
  } else {
    console.log("creatorId artıq mövcuddur ✅");
  }
})();

export default DB;
