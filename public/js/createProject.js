document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".add-form");
  const nameInp = document.querySelector("#project-name");
  const descInp = document.querySelector("#project-desc");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (nameInp.value == "") {
      window.showAlert(
        "Project name cannot be empty",
        "#FFFBE6",
        "#FAAD14",
        "fa-circle-exclamation"
      );
      return;
    }
    const creatorId = 1;
    const newData = {
      name: nameInp.value,
      description: descInp.value,
      creatorId,
    };
    console.log(newData);

    try {
      const res = await fetch("/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData),
      });
      const data = await res.json();

      if (res.ok) {
        form.reset();
        window.showAlert(data.message, "#F6FFED", "#B7EB8F", "fa-circle-check");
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
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  });
});
