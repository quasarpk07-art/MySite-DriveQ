const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");

if (bookingForm && formStatus) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.className = "form-status";
    formStatus.textContent = "";

    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      formStatus.textContent = "Проверь обязательные поля формы.";
      formStatus.classList.add("is-visible", "is-error");
      return;
    }

    const name = bookingForm.querySelector("#name").value.trim();
    const phone = bookingForm.querySelector("#phone").value.trim();
    const car = bookingForm.querySelector("#car").value;

    if (name.length < 2 || !phone) {
      formStatus.textContent = "Укажи корректное имя и номер телефона.";
      formStatus.classList.add("is-visible", "is-error");
      return;
    }

    formStatus.textContent =
      `Спасибо, ${name}! Демонстрационная заявка на ${car} заполнена. ` +
      "В реальном сервисе данные были бы отправлены менеджеру.";
    formStatus.classList.add("is-visible");

    bookingForm.reset();
  });
}
