const url = "https://api.adviceslip.com/advice";
const translateUrl = "https://api.mymemory.translated.net/get?q=";

const adviceIdElement = document.querySelector(".card__get-advice");
const adviceTextElement = document.querySelector(".card__advice");
const adviceButton = document.querySelector(".card__button");

async function fetchAdvice() {
  try {
    let dataAdvice = {};

    const resp = await fetch(url).then((resp) => resp.json());
    const { id, advice } = resp.slip;

    dataAdvice = {
      id: id,
      advice: advice,
    };

    return dataAdvice;
  } catch (error) {
    console.error("Error fetching advice:", error);
  }
}

adviceButton.addEventListener("click", async () => {
  document.querySelector(".bx").className = "bx  bx-loader-lines-alt animar-icon";

  const dataAdvice = await fetchAdvice();

  const URL = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    dataAdvice.advice,
  )}&langpair=en|pt`;

  try {
    const response = await fetch(URL);
    const data = await response.json();
    adviceTextElement.textContent = await data.responseData.translatedText;
    adviceIdElement.textContent = `Advice #${dataAdvice.id}`;
    document.querySelector(".bx").className = "bx  bx-fast-forward-circle";
  } catch (error) {
    console.error(error.mensage);
  }
});
