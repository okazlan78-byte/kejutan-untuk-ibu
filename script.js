const enterButton = document.querySelector('#enter-surprise')
const gate = document.querySelector('#gate')
const surprise = document.querySelector('#surprise')
const displayName = document.querySelector('#display-name')

enterButton.addEventListener('click', () => {
  const name = 'Ibu Umy'
  displayName.textContent = name
  gate.hidden = true
  surprise.hidden = false
  document.title = `Halo, Ibu ${name} — dengan sayang`
})
