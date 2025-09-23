/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputEl = document.querySelector('#input-el')
const convertBtn = document.querySelector('#convert-btn')

const unitLength = document.querySelector('#unit-length')
const unitVolume = document.querySelector('#unit-volume')
const unitMass = document.querySelector('#unit-mass')

convertBtn.addEventListener("click", function() {
  const inputValue = Number(inputEl.value)
  
  const feet = (inputValue * 3.281).toFixed(3)
  const meters = (inputValue / 3.281).toFixed(3)
  const gallons = (inputValue * 0.264).toFixed(3)
  const liters = (inputValue / 0.264).toFixed(3)
  const pounds = (inputValue * 2.204).toFixed(3)
  const kilograms = (inputValue / 2.204).toFixed(3)
  
  unitLength.innerHTML = `${inputEl.value} meters = ${feet} feet | ${inputEl.value} feet = ${meters} meters`
  unitVolume.innerHTML = `${inputEl.value} liters = ${gallons} gallons | ${inputEl.value} gallons = ${liters} liters`
  unitMass.innerHTML = `${inputEl.value} kilos = ${pounds} pounds | ${inputEl.value} pounds = ${kilograms} kilos`
  
})