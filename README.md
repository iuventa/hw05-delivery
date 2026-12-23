const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

მიტანის საფასურია: 6 GEL



const orderTotal = 50;
const distanceKm = 6;
const isMember = false;

მიტანის საფასურია: 0 GEL


const orderTotal = 42;
const distanceKm = 1;
const isMember = false;

მიტანის საფასურია: 0 GEL

კოდის წერის პროცესში მქონდა ერორი: ReferenceError: Cannot access 'deliveryPrice' before initialization
let deliveryPrice = deliveryPrice + distanceKm * deliveryPricePerKM;

აქ შეცდომა მქონდა ცვლადში და გავასწორე let deliveryPrice = deliveryStandartCost + distanceKm * deliveryPricePerKM; ასე.
