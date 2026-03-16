const countryList = {
USD: "US",
INR: "IN",
EUR: "EU",
GBP: "GB"
};

const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");

fromSelect.addEventListener("change", updateFlags);
toSelect.addEventListener("change", updateFlags);

async function convert(){

let amount = document.getElementById("amount").value;
let from = fromSelect.value;
let to = toSelect.value;

let url = `https://api.exchangerate-api.com/v4/latest/${from}`;

let response = await fetch(url);
let data = await response.json();

let rate = data.rates[to];
let result = amount * rate;

document.getElementById("result").innerText =
`${amount} ${from} = ${result.toFixed(2)} ${to}`;

}

function updateFlags(){

let fromCode = countryList[fromSelect.value];
let toCode = countryList[toSelect.value];

document.getElementById("fromFlag").src =
`https://flagsapi.com/${fromCode}/flat/64.png`;

document.getElementById("toFlag").src =
`https://flagsapi.com/${toCode}/flat/64.png`;

}