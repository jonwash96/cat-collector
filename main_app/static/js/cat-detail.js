const dateInput = document.getElementById('id_date'); // Select the date input by ID

const picker = MCDatepicker.create({
  el: '#id_date',
  dateFormat: 'yyyy-mm-dd',
  closeOnBlur: true,
  selectedDate: new Date()
});

dateInput.addEventListener("click", () => {
  picker.open();
});
