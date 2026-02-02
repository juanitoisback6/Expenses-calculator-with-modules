

export function printer (array,father) {

array.forEach((item)=>{
    
    
 if(item.amount < 0){

    const liCreate = document.createElement("li");
    liCreate.classList.add("minus");
    liCreate.innerHTML= `<h1>${item.text}</h1> ${item.amount}`

    
    father.appendChild(liCreate);

    const deleteBtn = document.createElement("button");
 deleteBtn.innerText = "X";
 deleteBtn.classList.add("deleteBtn");
 liCreate.appendChild(deleteBtn);

}else{

   const liCreate = document.createElement("li");
    liCreate.classList.add("plus");
    liCreate.innerHTML= `<h1>${item.text}</h1> ${item.amount}`
        father.appendChild(liCreate);
        const deleteBtn = document.createElement("button");
 deleteBtn.innerText = "X";
 deleteBtn.classList.add("deleteBtn");
 liCreate.appendChild(deleteBtn);

}})


};