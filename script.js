const API_URL = "https://hospital-queue-backend-96e8.onrender.com";

async function addPatient() {
  const name = document.getElementById("name").value;
  const symptoms = document.getElementById("symptoms").value;
  const msg = document.getElementById("message");

  if (!name || !symptoms) {
    msg.textContent = "⚠️ Please fill all fields!";
    msg.style.color = "red";
    return;
  }

  await fetch(`${API_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, symptoms }),
  });

  msg.textContent = "✅ Patient added successfully!";
  msg.style.color = "green";
  document.getElementById("name").value = "";
  document.getElementById("symptoms").value = "";
  loadQueue();
}

async function loadQueue() {
  const res = await fetch(`${API_URL}/queue`);
  const data = await res.json();
  const tbody = document.getElementById("queueBody");
  tbody.innerHTML = "";
  data.forEach((p, i) => {
    tbody.innerHTML += `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.symptoms}</td></tr>`;
  });
}
loadQueue();
setInterval(loadQueue, 5000);
