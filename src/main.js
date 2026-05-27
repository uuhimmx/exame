import './style.css'
const app = document.getElementById('app')

const form = document.createElement('form')
form.classList.add('form')
const task = document.createElement('input')
task.classList.add('task')
task.placeholder = "Введите задание"
const add = document.createElement('button')
add.type = "button"
add.classList.add('add')
add. textContent = "Добавить"

const place = document.createElement('div')
place.classList.add('place')

form.append(task, add)
app.append(form, place)

add.addEventListener('click', callBack)

function callBack(){
  const taskEnd = task.value
  place.append(getCard(taskEnd))
}

function getCard(task){
  const card = document.createElement('div')
  card.classList.add('card')
  const taskInfo = document.createElement('p')
  taskInfo.textContent = task

  const edit = document.createElement('button')
  edit.type = "button"
  edit.classList.add('edit')
  edit. textContent = "Изменить"
  edit.addEventListener('click', function(){
    const taskValue = prompt('Введите новое задание')
    taskInfo.textContent = taskValue
  })

  const delite = document.createElement('button')
  delite.type = "button"
  delite.classList.add('delite')
  delite. textContent = "Удалить"
  delite.addEventListener('click', function(){
    card.remove()
  })

  const completed = document.createElement('button')
  completed.type = "button"
  completed.classList.add('completed')
  completed. textContent = "Выполненно"
  completed.addEventListener('click', function(){
    edit.remove()
    completed.remove()
    card.classList.add('compliteTask')
  })

  card.append(taskInfo, edit, delite,completed)
  return card
}