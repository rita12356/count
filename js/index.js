// Контейнеры кнопок.
let plusNode = document.querySelector(`#plus`);
let amountNode = document.querySelector(`#amount`);
let minusNode = document.querySelector(`#minus`); 
let pluNode = document.querySelector(`#plu`);
let amounNode = document.querySelector(`#amoun`);
let minuNode = document.querySelector(`#minu`);
let plussNode = document.querySelector(`#pluss`);
let amountsNode = document.querySelector(`#amounts`);
let minussNode = document.querySelector(`#minuss`);
let count = 0;
let coun = 0;
let counts = 0;


plusNode.addEventListener(`click` , function() {
    amountNode.innerHTML = count = count+1;

});   

minusNode.addEventListener('click', function() {
  
    
      
    if(count <= 0){
        
        
    } else{
        amountNode.innerHTML = count = count-1;
        
    }

  
 
       
    
    
        
        
    

});

pluNode.addEventListener(`click`, function() {
    amounNode.innerHTML = coun = coun+1;
});

minuNode.addEventListener(`click`, function() {
    if(coun <= 0) {
    } else{
    amounNode.innerHTML = coun = coun-1;
    }
});
    
plussNode.addEventListener('click', function() {
    amountsNode.innerHTML = counts = counts+1;
});

minussNode.addEventListener(`click`, function() {
    if(counts <= 0) {
    } else{
    amountsNode.innerHTML = counts = counts-1;
    }
});

