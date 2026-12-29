const API_URL =
  "https://2h4d1u50ci.execute-api.ca-central-1.amazonaws.com/visitors";

async function updateCount() {
  const counterVal = document.getElementById("countId");
  if (!counterVal) return;

  const alreadyCounted = sessionStorage.getItem("counted");
  const method = alreadyCounted ? "GET" : "POST";

  try {
    const res = await fetch(API_URL, { method: method });
    const data = await res.json();
    counterVal.textContent = data.count;
    sessionStorage.setItem("counted", true);
  } catch (err) {
    console.log("could not load visitor count:", err);
  }
}

updateCount();
