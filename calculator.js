document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("calculator-form");
  const massInput = document.getElementById("mass");
  const alloySelect = document.getElementById("alloy");
  const machiningCheckbox = document.getElementById("machining");
  const certificateCheckbox = document.getElementById("certificate");
  const resultDiv = document.getElementById("result");

  let data;

  try {
    const response = await fetch("data.json");
    data = await response.json();
  } catch (e) {
    console.error("Ошибка загрузки данных:", e);
    resultDiv.textContent = "Ошибка загрузки данных";
    return;
  }

  // Заполнение списка сплавов
  data.alloys.forEach((alloy) => {
    const option = document.createElement("option");
    option.value = alloy.name;
    option.textContent = `${alloy.name} (${alloy.price_per_kg} руб./кг)`;
    alloySelect.appendChild(option);
  });

  // Функция пересчета цены
  const calculatePrice = () => {
    const mass = parseFloat(massInput.value);
    if (!mass || mass <= 0) {
      resultDiv.textContent = "Цена: — руб.";
      return;
    }

    const selectedAlloyName = alloySelect.value;
    const selectedAlloy = data.alloys.find(a => a.name === selectedAlloyName);

    if (!selectedAlloy) {
      resultDiv.textContent = "Цена: — руб.";
      return;
    }

    let price = mass * selectedAlloy.price_per_kg;

    if (machiningCheckbox.checked) {
      price *= data.coefficients.machining;
    }

    if (certificateCheckbox.checked) {
      price *= data.coefficients.certificate;
    }

    resultDiv.textContent = `Цена: ${price.toFixed(2)} руб.`;
  };

  // Обновление при изменении полей
  [massInput, alloySelect, machiningCheckbox, certificateCheckbox].forEach(el => {
    el.addEventListener("change", calculatePrice);
  });

  // Блокировка отправки формы
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
});