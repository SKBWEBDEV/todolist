const input = document.getElementById('input')
const btn = document.getElementById('btn')
const ul = document.getElementById('ul')
const btnTwo = document.getElementById('btnTwo')
const selected = document.querySelector('.selected')


btn.addEventListener('click', function(){
  if(input.value == ''){
    alert('give some text')
  }else{
    const li = document.createElement('li')
    ul.appendChild(li)
    li.innerHTML = input.value



    const span = document.createElement('span')
    span.innerHTML = 'x'
    span.style.marginLeft = '20px'
    span.style.backgroundColor = 'black'
    span.style.width = '30px'
    span.style.height = '30px'
    span.style.textAlign = 'center'
    span.style.borderRadius = '50px'
    span.onclick = function (event) {
      event.stopPropagation()
      li.remove()
    }
    li.appendChild(span)
    input.value = ''
  }
  btnTwo.addEventListener('click', function(){
    ul.innerHTML = ''
  })
  
})



