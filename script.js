function submitComplaint() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let dept = document.getElementById("department").value;
  let text = document.getElementById("complaint").value;

  if (name=="" || email=="" || phone=="" || dept=="" || text=="") {
    alert("Please fill all details");
    return;
  }

  let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

  complaints.push({
    name: name,
    email: email,
    phone: phone,
    department: dept,
    text: text,
    status: "Pending"
  });

  localStorage.setItem("complaints", JSON.stringify(complaints));
  alert("Complaint submitted successfully!");

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("department").value = "";
  document.getElementById("complaint").value = "";
}

function loadComplaints() {
  let list = document.getElementById("adminList");
  let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  list.innerHTML = "";

  complaints.forEach((c, i) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <b>Name:</b> ${c.name}<br>
      <b>Email:</b> ${c.email}<br>
      <b>Phone:</b> ${c.phone}<br>
      <b>Department:</b> ${c.department}<br><br>

      <b>Complaint:</b><br>${c.text}<br><br>

      Status:
      <select onchange="updateStatus(${i}, this.value)">
        <option ${c.status=="Pending"?"selected":""}>Pending</option>
        <option ${c.status=="In Progress"?"selected":""}>In Progress</option>
        <option ${c.status=="Solved"?"selected":""}>Solved</option>
      </select>

      <br><br>
      <button onclick="deleteComplaint(${i})" style="background:#ef4444;">
        🗑️ Delete
      </button>
      <hr>
    `;
    list.appendChild(li);
  });
}

function updateStatus(index, status) {
  let complaints = JSON.parse(localStorage.getItem("complaints"));
  complaints[index].status = status;
  localStorage.setItem("complaints", JSON.stringify(complaints));
}

function deleteComplaint(index) {
  if (!confirm("Delete this complaint?")) return;
  let complaints = JSON.parse(localStorage.getItem("complaints"));
  complaints.splice(index, 1);
  localStorage.setItem("complaints", JSON.stringify(complaints));
  loadComplaints();
}
