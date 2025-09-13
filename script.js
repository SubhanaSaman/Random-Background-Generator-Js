
function generate(){
    
    let choices = ['pink','skyblue','hotpink','green','yellow','purple','salmon']

let colorChoice = choices[Math.floor(Math.random()*choices.length)];
document.body.style.backgroundColor = colorChoice

}