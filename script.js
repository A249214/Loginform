let textinput = document.getElementById('textinput')
let emailinput = document.getElementById('emailinput')
let form = document.getElementById('form')
let para1 = document.getElementById('para1')
let para2 = document.getElementById('para2')

form.addEventListener('submit', function (e){
    e.preventDefault()
    para1.innerhtml = textinput.value 
    para2.innerhtml = emailinput.value 
    textinput.value = ''
    emailinput.value = ''
    
})