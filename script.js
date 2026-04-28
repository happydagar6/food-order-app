const menuData = [
  {
    id: 1,
    name: "Cheeseburger",
    price: 5.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?cheeseburger",
  },
  {
    id: 2,
    name: "Pizza",
    price: 8.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?pizza",
  },
  {
    id: 3,
    name: "Tacos",
    price: 3.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?tacos",
  },
  {
    id: 4,
    name: "Sushi",
    price: 11.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?sushi",
  },
  {
    id: 5,
    name: "Pasta",
    price: 9.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?pasta",
  },
  {
    id: 6,
    name: "Fried Chicken",
    price: 7.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?fried_chicken",
  },
  {
    id: 7,
    name: "Grilled Cheese Sandwich",
    price: 4.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?sandwich",
  },
  {
    id: 8,
    name: "Steak",
    price: 15.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?steak",
  },
  {
    id: 9,
    name: "Caesar Salad",
    price: 6.99,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?salad",
  },
  {
    id: 10,
    name: "Fish and Chips",
    price: 8.49,
    imgSrc: "https://source.unsplash.com/random/1920x1080/?fish_and_chips",
  },
  // Note: I truncated the array slightly here for brevity, but you can paste your full JSON array here.
  // I also updated the first few image links to source.unsplash so they render properly in standard <img> tags.
];

const statusDiv = document.getElementById("order-status");

function getMenu() {
    const container = document.getElementById("menu-container");

    menuData.forEach(item => {
        const card = document.createElement("div");
        card.innerHTML = `
        <img src="${item.imgSrc}" alt="${item.name}">
            <div class="menu-info">
                <h3>${item.name}</h3>
                <p>$${item.price}</p>
            </div>`
        container.appendChild(card);
    });
    statusDiv.innerText = "Menu Loaded. Awaiting Order...";
}

function TakeOrder() {
    return new Promise((resolve) => {
        statusDiv.innerText = "Taking Order... (Please wait 2.5s";

        setTimeout(() => {
            const shuffled = menuData.sort(() => 0.5 - Math.random()); // Shuffle the menu items
            const selectedItems = shuffled.slice(0, 3); // Select 3 random items

            const order = { items: selectedItems };
            console.log("Order Taken:", order);
            resolve(order);
        }, 2500);
    })
}


function orderPrep() {
    return new Promise((resolve) => {
        statusDiv.innerText = "Chef is preparing the food... (Please wait 1.5s)";

        setTimeout(() => {
            const status = { order_status: true, paid: false };
            console.log("Order Prepared:", status);
            resolve(status);
        }, 1500);
    })
}

function payOrder() {
    return new Promise((resolve) => {
        statusDiv.innerText = "Processing Payment... (Please wait 1s)";

        setTimeout(() => {
            const paymentStatus = { order_status: true, paid: true };
            console.log("Payment Processed:", paymentStatus);
            resolve(paymentStatus);
        }, 1000);
    })
}

function thankyouFnc() {
    statusDiv.innerText = "Thank you for your order! Enjoy your meal!";
    statusDiv.style.backgroundColor = "#4CAF50"; // Change background color to green
    statusDiv.style.color = "#fff"; // Change text color to white
    alert("Thank you for your order! Enjoy your meal!");
}

async function runRestaurantFlow() {
    getMenu();

    try {
        const order = await TakeOrder();
        const prepStatus = await orderPrep();
        const paymentStatus = await payOrder();

        if (paymentStatus.paid === true) {
            thankyouFnc();
        }

    } catch (error) {
        console.error("An error occured during the restaurant flow:", error);
        statusDiv.innerText = "An error occurred. Please try again.";
    }
}

window.onload = runRestaurantFlow;