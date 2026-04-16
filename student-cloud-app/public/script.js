async function addStudent() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;

  await fetch("/api/addStudent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, age })
  });

  alert("Saved to Cloud!");
}

async function loadStudents() {
  const res = await fetch("/api/getStudents");
  const data = await res.json();

  let html = "<h3>Students</h3>";

  data.forEach((s, i) => {
    html += `<p>${i + 1}. ${s.name} - ${s.age}</p>`;
  });

  document.getElementById("output").innerHTML = html;
}