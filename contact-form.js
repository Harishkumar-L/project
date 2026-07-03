document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = e.target;
  const statusEl = document.getElementById("formStatus");
  const payload = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value,
  };

  statusEl.className = "";
  statusEl.textContent = "Sending...";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (response.ok) {
      statusEl.className = "success";
      statusEl.textContent = data.message;
      form.reset();
    } else {
      statusEl.className = "error";
      statusEl.textContent = data.error || "Something went wrong.";
    }
  } catch (err) {
    statusEl.className = "error";
    statusEl.textContent = "Could not reach the server. Please try again.";
  }
});
