const shipments = {
  "ABC123": {
    orderId: "ORD1001",
    orderDate: "Sep 24, 2025",
    status: "Ordered",
    eta: "Sep 28, 2025",
    product: {
      name: "TUSI Casual Solid Women White, Black Top",
      seller: "TUSIFASHION",
      price: 171,
      listingPrice: 999,
      discount: 828,
      image: "https://rukminim2.flixcart.com/image/480/640/xif0q/top/o/g/q/m-1-tusi-tank-top-maroon-tusi-original-imahfmk9zpeaghyj.jpeg?q=90"
    },
    delivery: {
      name: "Rupa",
      phone: "9603720547",
      address: "18_326 Anjaya colony, Near Anjaneya Swamy Temple"
    }
  },
  "XYZ789": {
    orderId: "ORD1002",
    orderDate: "Sep 23, 2025",
    status: "Dispatched",
    eta: "Sep 29, 2025",
    product: {
      name: "Nike Sports Shoes",
      seller: "Nike Official",
      price: 2999,
      listingPrice: 3999,
      discount: 1000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxccGO7SCbY-QNAb4edW0cC_-UMuCAUibHUA&s"
    },
    delivery: {
      name: "Ravi Kumar",
      phone: "9876543210",
      address: "Flat No 45, Green Residency, Hyderabad"
    }
  },
  "LMN456": {
    orderId: "ORD1003",
    orderDate: "Sep 20, 2025",
    status: "Delivered",
    eta: "Sep 25, 2025",
    product: {
      name: "Apple iPhone 15 Pro",
      seller: "Apple India",
      price: 129999,
      listingPrice: 139999,
      discount: 10000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZe5b4s-VpMYVndCTXea2bieiD5qN0rR9aGA&s"
    },
    delivery: {
      name: "Sita Devi",
      phone: "9123456780",
      address: "Plot No 12, Madhapur, Hyderabad"
    }
  },
  "XYZ856": {
    orderId: "ORD1004",
    orderDate: "Sep 25, 2025",
    status: "Out for Delivery",
    eta: "Sep 27, 2025",
    product: {
      name: "Samsung Galaxy Watch 6",
      seller: "Samsung Official Store",
      price: 18999,
      listingPrice: 22999,
      discount: 4000,
      image: "https://images.samsung.com/in/galaxy-watch6-classic/feature/galaxy-watch6-classic-roaming-bottom-mo.jpg"
    },
    delivery: {
      name: "Anil Sharma",
      phone: "9090909090",
      address: "Sector 45, Noida, Uttar Pradesh"
    }
  }
};

// Load history from localStorage
let historyData = JSON.parse(localStorage.getItem("trackingHistory")) || [];

// Track courier function
function trackCourier() {
  const input = document.getElementById("trackingInput").value.trim();
  const orderCard = document.getElementById("orderCard");

  if (shipments[input]) {
    const shipment = shipments[input];
    orderCard.classList.remove("hidden");

    // Fill Order Details
    document.getElementById("orderDetails").innerHTML = `
      <p><strong>Order ID:</strong> ${shipment.orderId}</p>
      <p><strong>Date:</strong> ${shipment.orderDate}</p>
      <p><strong>Status:</strong> ${shipment.status}</p>
      <p><strong>ETA:</strong> ${shipment.eta}</p>
    `;

    // Fill Product Details
    document.getElementById("productDetails").innerHTML = `
      <p><strong>Product:</strong> ${shipment.product.name}</p>
      <p><strong>Seller:</strong> ${shipment.product.seller}</p>
      <p><strong>Price:</strong> ₹${shipment.product.price}</p>
      <img src="${shipment.product.image}" alt="Product Image" />
    `;

    // Fill Price Details
    document.getElementById("priceDetails").innerHTML = `
      <p>Listing Price: <s>₹${shipment.product.listingPrice}</s></p>
      <p>Selling Price: ₹${shipment.product.price + shipment.product.discount}</p>
      <p style="color: green;">Extra Discount: -₹${Math.floor(shipment.product.discount / 2)}</p>
      <p>Special Price: ₹${shipment.product.price + Math.floor(shipment.product.discount / 2)}</p>
      <p style="color: green;">Other Discount: -₹${Math.ceil(shipment.product.discount / 2)}</p>
      <p>Total Fees: ₹16</p>
      <hr>
      <p><strong>Total Amount: ₹${shipment.product.price}</strong></p>
      <div class="payment-box">
        <span class="payment-badge">₹</span> Cash On Delivery
      </div>
    `;

    // Fill Delivery Details
    document.getElementById("deliveryDetails").innerHTML = `
      <p><strong>Name:</strong> ${shipment.delivery.name}</p>
      <p><strong>Phone:</strong> ${shipment.delivery.phone}</p>
      <p><strong>Address:</strong> ${shipment.delivery.address}</p>
    `;

    // Highlight Timeline Progress
    animateProgress(shipment.status);

    // Save to History
    const now = new Date().toLocaleString();
    historyData.unshift({ id: input, trackedAt: now });
    saveHistory();

  } else {
    alert("Tracking ID not found. Try: ABC123, XYZ789, LMN456, XYZ856");
    orderCard.classList.add("hidden");
  }
}

function animateProgress(status) {
  let activeStep = 1;
  switch (status) {
    case "Ordered": activeStep = 1; break;
    case "Dispatched": activeStep = 2; break;
    case "Out for Delivery": activeStep = 3; break;
    case "Delivered": activeStep = 4; break;
  }

  for (let i = 1; i <= 4; i++) {
    const step = document.getElementById("step" + i);
    if (i <= activeStep) step.classList.add("active");
    else step.classList.remove("active");
  }
}

function saveHistory() {
  localStorage.setItem("trackingHistory", JSON.stringify(historyData));
}

function showHistory() {
  document.getElementById("homeSection").classList.add("hidden");
  document.getElementById("introSection").classList.add("hidden");
  document.getElementById("historySection").classList.remove("hidden");

  const list = document.getElementById("historyList");
  list.innerHTML = "";

  historyData.forEach((item, index) => {
    const shipment = shipments[item.id];
    const li = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.innerHTML = `<strong>${item.id}</strong> → ${shipment?.status || "Unknown"}
      <br><small>Tracked on: ${item.trackedAt}</small>`;
    textSpan.style.cursor = "pointer";
    textSpan.addEventListener("click", () => {
      showHome();
      document.getElementById("trackingInput").value = item.id;
      trackCourier();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.addEventListener("click", () => {
      historyData.splice(index, 1);
      saveHistory();
      showHistory();
    });

    li.appendChild(textSpan);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function clearHistory() {
  if (confirm("Are you sure you want to clear all history?")) {
    historyData = [];
    localStorage.removeItem("trackingHistory");
    showHistory();
  }
}

function showHome() {
  document.getElementById("introSection").classList.add("hidden");
  document.getElementById("homeSection").classList.remove("hidden");
  document.getElementById("historySection").classList.add("hidden");
}

function startTracking() {
  const intro = document.getElementById("introSection");
  intro.classList.add("hidden"); // hide intro
  showHome();
}
