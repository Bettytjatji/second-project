//header section
const hamburger = document.getElementById("hamburger");
  const navMenu = document.querySelector(".nav-menu");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
  
let current = 0;
const images = [
    document.getElementById('img1'),
    document.getElementById('img2'),
    document.getElementById('img3')
];

function switchImages() {
    // Hide all images
    images.forEach(img => img.classList.remove('show'));

    // Show the current image
    images[current].classList.add('show');

    // Update to the next image, cycling back to 0
    current = (current + 1) % images.length;
}

// Initially show the first image
images[0].classList.add('show');

// Switch every 2 seconds
setInterval(switchImages, 2000);


document.querySelector('.query-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form from submitting normally

    // Get values (optional)
    const name = this.name.value;
    
    // Show a message (you can improve this)
    alert(`Thank you, ${name}! Your message has been received.`);

    // Optionally reset the form
    this.reset();
  });

  //for menu or khathalogi

function showMenu(category) {
  const menu = document.getElementById(category);

  // If clicked menu is already open, hide it
  if (!menu.classList.contains('hidden')) {
    menu.classList.add('hidden');
    return;
  }

  // Otherwise hide all and show the clicked one
  document.querySelectorAll('.menu-items').forEach(m => m.classList.add('hidden'));
  menu.classList.remove('hidden');
}
// Order now section
let orders = [];
let pickupChoice = "";

// Step 1 - add order
function addOrder() {
  const orderInput = document.getElementById("orderInput").value.trim();
  if (orderInput !== "") {
    orders.push(orderInput);
    document.getElementById("orderInput").value = "";
    document.getElementById("step1").classList.add("hidden");
    document.getElementById("step2").classList.remove("hidden");
  } else {
    alert("Please enter an item to order.");
  }
}

// Step 2 - continue order
function continueOrder() {
  document.getElementById("step1").classList.remove("hidden");
  document.getElementById("step2").classList.add("hidden");
}

// Step 2 - proceed to pickup
function proceedPickup() {
  document.getElementById("step2").classList.add("hidden");
  document.getElementById("step3").classList.remove("hidden");
}

// Step 3 - pickup option
function chooseOption(option) {
  pickupChoice = option;
  document.getElementById("step3").classList.add("hidden");

  if (option === "Delivery") {
    document.getElementById("stepAddress").classList.remove("hidden");
  } else {
    document.getElementById("step4").classList.remove("hidden");
  }
}

function proceedFinalize() {
  const address = document.getElementById("userAddress").value.trim();
  if (address === "") {
    alert("Please enter your address for delivery.");
    return;
  }
  document.getElementById("stepAddress").classList.add("hidden");
  document.getElementById("step4").classList.remove("hidden");
}


// Step 4 - finalize
function finalizeOrder() {
  const userName = document.getElementById("userName").value.trim();
  const address = document.getElementById("userAddress").value.trim();

  if (userName === "") {
    alert("Please enter your name.");
    return;
  }

  // Fill summary
  document.getElementById("orderList").innerHTML = orders.map(item => `<li>${item}</li>`).join("");
  document.getElementById("pickupOption").innerText = pickupChoice;

  // Show address only if delivery
  if (pickupChoice === "Delivery") {
    document.getElementById("addressSummary").innerText = address;
    document.getElementById("addressSummaryRow").style.display = "block";
  } else {
    document.getElementById("addressSummaryRow").style.display = "none";
  }

  document.getElementById("thankYouMessage").innerText = `Thank you, ${userName}. Your order has been placed!`;

  // Show summary
  document.getElementById("step4").classList.add("hidden");
  document.getElementById("step5").classList.remove("hidden");
}
// Reset / start a new order
function resetOrder() {
  orders = [];
  pickupChoice = "";
  document.getElementById("orderInput").value = "";
  document.getElementById("userName").value = "";
  document.getElementById("userAddress").value = "";

  // Hide all steps
  document.getElementById("step5").classList.add("hidden");
  document.getElementById("step4").classList.add("hidden");
  document.getElementById("step3").classList.add("hidden");
  document.getElementById("stepAddress").classList.add("hidden");
  document.getElementById("step2").classList.add("hidden");

  // Reset summary
  document.getElementById("orderList").innerHTML = "";
  document.getElementById("pickupOption").innerText = "";
  document.getElementById("addressSummary").innerText = "";
  document.getElementById("addressSummaryRow").style.display = "none";
  document.getElementById("thankYouMessage").innerText = "";

  // Show first step again
  document.getElementById("step1").classList.remove("hidden");
}

// End of order now section