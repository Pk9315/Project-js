// Electricity bill calculator
let customerName = "Pritam"
let units = 350
let bill;
let discount;


if(units <= 100){
    bill = units * 5 
}else if(units <= 200){
    bill = 100 * 5 + (units-100)* 7 
}else {
    bill = 100 * 5 + 100 *7 + (units-200) * 10
}
if(bill > 2000){
    discount = bill * 0.1
}else{
    discount = 0
}
let finalPrice = bill - discount
console.log("Customer Details")
console.log("Customer Name: ", customerName)
console.log("Units Consumed: ", units)
console.log("Original Bill: ", bill)
console.log("Discount: ", discount)
console.log("Final Price: ", finalPrice)