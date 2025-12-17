// Deleted Project
async function DeleteProject(projectId) {
 
  try {
    const res = await fetch(`/projects/${projectId}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok) {
      window.showAlert(data.message, "#F6FFED", "#B7EB8F", "fa-circle-check");
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } else {
      window.showAlert(
        data.message || data.error,
        "#FFF2F0",
        "#e06264ff",
        "fa-circle-xmark"
      );
    }
  } catch (err) {
    console.error(err);
    alert("Server error");
  }
}

// DOM LISTENER
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".project-cards");

  container.addEventListener("click", async (e) => {
    const deleteBtn = e.target.closest(".pc__delete-btn");
    if (!deleteBtn) return;

    showConfirmAlert(
      "Delete Project",
      "Are you sure you want to delete this project?",
      () => {
       
        DeleteProject(deleteBtn.dataset.id);
      },
      () => {
       
        console.log("Deletion declined");
      }
    );
  });
});

