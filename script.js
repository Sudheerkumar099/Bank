let balance =0;

function depositAmount(){
    let  amount= Number(document.getElementById("deposit").value);
    if(amount>=0){
        balance=balance+amount;
        updateBalance();
     document.getElementById("deposit").value="";
    }
    console.log(balance);
}


function withdrawAmount(){
    let  amount= Number(document.getElementById("Withdraw").value);
   if(amount>0 && amount<=balance){
        balance= balance-amount;
         updateBalance();
   } else{
    alert("invalid amount");
   }      
    document.getElementById("Withdraw").value="";

}



// function updateBalance(){
//     document.getElementById("balanceDisplay").innerHTML= balance;
// }
function updateBalance() {
        document.getElementById("balanceDisplay").innerText ="₹"+ balance;//.toFixed(2);
      }