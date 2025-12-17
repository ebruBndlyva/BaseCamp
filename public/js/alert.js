document.addEventListener("DOMContentLoaded", () => {
  const alertBox = document.querySelector(".customAlert");
  const alertMessage = document.querySelector(".alertMessage");
  const alertIcon = document.querySelector(".alertIcon");
  window.showAlert = (message, bgColor, borderColor, iconClass) => {
    alertMessage.innerText = message;
    alertIcon.classList.add(iconClass);
    alertBox.classList.remove("hidden");
    alertBox.style.backgroundColor = bgColor;
    alertBox.style.borderColor = borderColor;
    alertIcon.style.color = borderColor;
    setTimeout(() => {
      closeAlert();
    }, 2000);
  };
  function closeAlert() {
    alertBox.classList.add("hidden");
  }
//   Confirm alert
  const confirmAlert = document.getElementById("customAlert");
  const alertTitle = document.getElementById("alertTitle");
  const alertDescription = document.getElementById("alertDescription");
  const acceptBtn = document.getElementById("acceptBtn");
  const declineBtn = document.getElementById("declineBtn");
  const closeBtn = document.getElementById("closeBtn");

  window.showConfirmAlert = (title, description, onAccept, onDecline) => {
    alertTitle.textContent = title;
    alertDescription.textContent = description;

    confirmAlert.classList.remove("hidden");

    function cleanup() {
      acceptBtn.removeEventListener("click", onAcceptHandler);
      declineBtn.removeEventListener("click", onDeclineHandler);
      closeBtn.removeEventListener("click", onCloseHandler);
      confirmAlert.classList.add("hidden");
    }

    function onAcceptHandler() {
      cleanup();
      if (onAccept) onAccept();
    }

    function onDeclineHandler() {
      cleanup();
      if (onDecline) onDecline();
    }

    function onCloseHandler() {
      cleanup();
    }

    acceptBtn.addEventListener("click", onAcceptHandler);
    declineBtn.addEventListener("click", onDeclineHandler);
    closeBtn.addEventListener("click", onCloseHandler);
  };
});
