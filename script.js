const API_URL = "http://localhost:5000/api/tasks"; 

async function addTask() {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !description) {
    alert("Please enter both title and description");
    return;
  }

  const task = { title, description }; 

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task)
    });

    if (!res.ok) throw new Error("Failed to create task");

    document.getElementById("confirmationMsg").innerText = "w Task added!";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
  } catch (err) {
    console.error("Error:", err);
    document.getElementById("confirmationMsg").innerText = " Error adding task.";
  }
}

