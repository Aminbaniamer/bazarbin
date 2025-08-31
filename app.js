let goldBoxes = document.querySelector(".gold-container");
let currencyBoxes = document.querySelector(".currency-container");
let cryptoCurrencyBoxes = document.querySelector(".crypto-currency-container");

async function getData() {
  let response = await fetch(
    "https://BrsApi.ir/Api/Market/Gold_Currency.php?key=BBRFanExUtHfCpPSP4r4xI9Rc5YIFysc"
  );
  let data = await response.json();
  return data;
}

function renderCards(container, items) {
  items.forEach((item) => {
    let box = document.createElement("div");
    box.classList = "col-6 col-md-3";
    box.innerHTML = `
      <div class="card rounded-4 shadow p-3">
        <div class="card-body">
          <h5 class="card-title">${item.name}</h5>
          <h6 class="card-subtitle mb-2 text-body-secondary">
            ${Number(item.price).toLocaleString("fa-IR")} ${item.unit}
          </h6>
          <p class="card-text">${item.time}</p>
        </div>
      </div>
    `;
    container.appendChild(box);
  });
}

getData().then((data) => {
  renderCards(goldBoxes, data.gold);
  renderCards(currencyBoxes, data.currency);
  renderCards(cryptoCurrencyBoxes, data.cryptocurrency);
});
