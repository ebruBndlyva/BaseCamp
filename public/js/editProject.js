document.addEventListener("DOMContentLoaded", () => {
  const editForm = document.querySelector(".main-content");
  const nameInp = document.querySelector("#edit-name");
  const descInp = document.querySelector(".form-textarea");
  const emailInp = document.querySelector("#edit-email");
  const roleInp = document.querySelector(".checkbox-input");
  const delBtn = document.querySelector(".edit-delete-btn");
  console.log(editForm);
  editForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const role = roleInp.checked ? "admin" : "member";
    if (nameInp.value == "") {
      window.showAlert(
        "Project name cannot be empty",
        "#FFFBE6",
        "#FAAD14",
        "fa-circle-exclamation"
      );
      return;
    }
    const newData = {
      name: nameInp.value,
      description: descInp.value,
      email: emailInp.value,
      role,
    };
    console.log(newData);
    try {
      const res = await fetch(`/projects/edit/${editForm.dataset.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData),
      });
      const data = await res.json();

      if (res.ok) {
        editForm.reset();
        window.showAlert(data.message, "#F6FFED", "#B7EB8F", "fa-circle-check");
        setTimeout(() => {
          //   window.location.href = "/projects";
        }, 2000);
      } else {
        window.showAlert(
          data.message || data.error,
          "#FFF2F0",
          "#e06264ff",
          "fa-circle-xmark"
        );
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  });
  delBtn.addEventListener("click", async () => {
    const projectId = delBtn.dataset.id;
    showConfirmAlert(
      "Delete Project",
      "Are you sure you want to delete this project?",
      async () => {
        try {
          const res = await fetch(`/projects/${projectId}`, {
            method: "DELETE",
          });
          const data = await res.json();
          if (res.ok) {
            window.showAlert(
              data.message,
              "#F6FFED",
              "#B7EB8F",
              "fa-circle-check"
            );
            setTimeout(() => {
              window.location.href = "/projects";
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
      },
      () => {
        console.log("Deletion declined");
      }
    );
  });
});
