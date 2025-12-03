// Instance mem
// reservations storage with FormData objects
const reservations = {};
// helper reseravations storage for email look up
const resEmails = new Set();
// helper reseravations storage for date look up
const resDates = new Set();

// move to order page
document.getElementById("order-here").addEventListener("click", function () {
  window.location.href = "order.html";
});

// call restaurant
document.getElementById("call-here").addEventListener("click", function () {
  if (confirm("Do you want to call +1 (234) 567-890?")) {
    window.location.href = "tel:+1234567890";
  }
});

//Reservation form submission
const reservationForm = document.getElementById("reservation-form");
reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();
  // alert("Reservation submitted!");
  const formData = new FormData(reservationForm);
  let resStorageKey = formData.get("date") + "//" + formData.get("email");
  const data = Object.fromEntries(formData.entries());
  let currEmail = data.email;
  let currDate = data.date;
  // Check for empty fields and duplicate date or email
  if (!data.name || !data.email || !data.partySize || !data.date) {
    alert("Please fill in all fields.");
    return;
  } else {
    // using set for O(1) look up time
    if (resDates.has(currDate)) {
      alert(
        "No available table for selected date. Please choose another date."
      );
      return;
    } else if (resEmails.has(currEmail)) {
      alert(
        "Seems like you already have a current reservation. Due to high demand, we are only allowing one reservation per email."
      );
      return;
    } else {
      reservations[currEmail] = data;
      resEmails.add(currEmail);
      resDates.add(currDate);
      alert("Reservation successful!");
      // Clear the form
      document.getElementById("reservation-form").reset();
      return;
    }
  }
});
