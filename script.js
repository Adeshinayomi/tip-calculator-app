const bill=document.querySelector('.bill');
const custom=document.getElementById('custom')
const btns=document.querySelectorAll('.btns');
const person0=document.querySelector('.person');
const tipAmount=document.querySelector('.tip-amount');
const totalAmount=document.querySelector('.total')
let billl=0
let tip=0
let person=0
let totalTip=0
let totalPerPerson=0

document.querySelectorAll('.form').forEach((form)=>{
form.addEventListener('submit',(e)=>{
    e.preventDefault()
})
})
bill.addEventListener('keyup',(e)=>{
    billl=Number(bill.value) 
    totalPerPerson=billl/person
    totalTip=totalPerPerson*tip
    const total=totalPerPerson+totalTip
    tipAmount.innerHTML=`$${Math.floor((totalTip)*100)/100}`;
    totalAmount.innerHTML=`$${total.toFixed(2)}`
    document.querySelector('.reset').classList.add('bg-Green400')
    document.querySelector('.reset') .classList.remove('bg-cyan-800')

    if(tipAmount.innerHTML === '$NaN'){
        tipAmount.innerHTML=`$0.00`
        totalAmount.innerHTML=`$0.00`
    }
})
person0.addEventListener('keyup',(e)=>{
    if(person0.value === ''){
        person0.classList.remove('focus:border-Green900')
        person0.classList.add('focus:border-red-400')
        document.querySelector('.error').classList.remove('hidden')
    }else{
        document.querySelector('.error').classList.add('hidden')
         person0.classList.add('focus:border-Green900')
        person0.classList.remove('focus:border-red-400')
    }
    person=Number(person0.value)
    totalPerPerson=billl/person
    totalTip=totalPerPerson*tip
    const total=totalPerPerson+totalTip
    tipAmount.innerHTML=`$${Math.floor((totalTip)*100)/100}`;
    totalAmount.innerHTML=`$${total.toFixed(2)}`
        if(tipAmount.innerHTML === '$Infinity' || tipAmount.innerHTML === '$NaN'){
        tipAmount.innerHTML=`$0.00`
        totalAmount.innerHTML=`$0.00`
    }
})
custom.addEventListener('keyup',()=>{
    const id=Number(custom.value)
    const btnValue=Number(id);
    tip=btnValue/100
    totalTip=totalPerPerson*tip
    const total=totalPerPerson+totalTip
    tipAmount.innerHTML=`$${Math.floor((totalTip)*100)/100}`;
    totalAmount.innerHTML=`$${total.toFixed(2)}`
})
btns.forEach((btn)=>{
    btn.addEventListener('click',()=>{
      const id=btn.dataset.id
      const btnValue=Number(id);
      tip=btnValue/100
      totalTip=totalPerPerson*tip
      const total=totalPerPerson+totalTip
      tipAmount.innerHTML=`$${Math.floor((totalTip)*100)/100}`;
      totalAmount.innerHTML=`$${total.toFixed(2)}`
    })
})

document.querySelector('.reset').addEventListener('click',()=>{
    totalAmount.innerHTML='$0.00'
    tipAmount.innerHTML='$0.00'
    bill.value=''
    person0.value=''
    document.querySelector('.reset').classList.remove('bg-Green400')
    document.querySelector('.reset').classList.add('bg-cyan-800')
})

// console.log(totalPerPerson)
// console.log(Math.floor((totalTip)*100)/100)
// console.log(total.toFixed(2))


// console.log(Math.floor(bill*100)/100)