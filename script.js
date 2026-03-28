const keys = document.querySelectorAll('.keys button')
const display = document.querySelector('.display')
const one = document.querySelector('#one')
const two = document.querySelector('#two')
const three = document.querySelector('#three')


let text = ""
let opr = ['+', '-', '*', "/"]
keys.forEach((a)=>{
    a.addEventListener('click',(e)=>{
    	let val = e.target.dataset.value
    	if(val === "equal"){
    		text= eval(text)
    		display.innerText = text
            text = ""

    	}else if(val === "clear"){
    		text = ""
            display.innerText = "0"
    	}else if(val === "del"){
               text = text.slice(0, -1);
               display.innerText = text || "0"
        }else{
    		let last = text.slice(-1)
    		if(opr.includes(val) && opr.includes(last)){
              text = text.slice(0, -1) + val
    		}else{
    			text += val
    		}
    		display.innerText = text
              
    	}

    })
})
one.addEventListener('click', ()=>{
    document.documentElement.removeAttribute('data-theme');
})
two.addEventListener('click', ()=>{
	document.documentElement.setAttribute('data-theme', 3)
})
three.addEventListener('click', ()=>{
    document.documentElement.setAttribute('data-theme', 2)
})