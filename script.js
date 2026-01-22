function openForm(packageName) {
  document.getElementById("bookingForm").style.display = "block";
  document.getElementById("packageName").value = packageName;
}

function saveBooking() {

  let packageName = document.getElementById("packageName").value;
  let name = document.getElementById("userName").value;
  let email = document.getElementById("userEmail").value;
  let people = document.getElementById("peopleCount").value;

  if (name === "" || email === "" || people === "") {
    alert("Please fill all details");
    return;
  }

  let booking = {
    package: packageName,
    name: name,
    email: email,
    people: people
  };

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  alert("Booking Successful ✅");

  // form reset
  document.getElementById("userName").value = "";
  document.getElementById("userEmail").value = "";
  document.getElementById("peopleCount").value = "";

  // form close
  document.getElementById("bookingForm").style.display = "none";
}
function downloadExcel() {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  if (bookings.length === 0) {
    alert("No bookings found");
    return;
  }

  let csv = "Package,Name,Email,People\n";

  bookings.forEach(b => {
    csv += `${b.package},${b.name},${b.email},${b.people}\n`;
  });

  let blob = new Blob([csv], { type: "text/csv" });
  let url = URL.createObjectURL(blob);

  let a = document.createElement("a");
  a.href = url;
  a.download = "bookings.csv";
  a.click();
}
