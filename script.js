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
})
person0.addEventListener('keyup',(e)=>{
    person=Number(person0.value)
    totalPerPerson=billl/person
    totalTip=totalPerPerson*tip
    const total=totalPerPerson+totalTip
    tipAmount.innerHTML=`$${Math.floor((totalTip)*100)/100}`;
    totalAmount.innerHTML=`$${total.toFixed(2)}`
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
    totalAmount.innerHTML=''
    tipAmount.innerHTML=''
    bill.value=''
    person0.value=''
})

// console.log(totalPerPerson)
// console.log(Math.floor((totalTip)*100)/100)
// console.log(total.toFixed(2))


// console.log(Math.floor(bill*100)/100)