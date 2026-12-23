// delivery.js - დაწერე delivery.js, ერთი სრული პროგრამა ოთხი ნაწილით: მონაცემები (შეკვეთის ჯამი, მანძილი, წევრია თუ არა), გამოთვლა (მიტანის საფასური), გადაწყვეტილება (უფასო მიტანა თუ არა) და შედეგი (ერთი გასაგები წინადადება). საფასურის წესები თავად აირჩიე, მაგალითად: უფასოა წევრებისთვის ან 50-იანი და მეტი შეკვეთისთვის, სხვა შემთხვევაში 3 პლუს 0.5 ყოველ კილომეტრზე.
// Rules: თუ წევრია უფასო მიტანა, თუ 50-ზე მეტი შეკვეთა აქვს უფასო მიტანა, თუ 1 კილომეტრზე ახლოსაა უფასო მიტანა.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
const deliveryStandartCost = 3;
const deliveryPricePerKM = 0.5;
// calculation
let deliveryPrice = deliveryStandartCost + distanceKm * deliveryPricePerKM;
// decision
if(orderTotal >= 50 || distanceKm <= 1 || isMember){
    deliveryPrice = 0;
}
// result
console.log(`მიტანის საფასურია: ${deliveryPrice} GEL`);
