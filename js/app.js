// SAM - App 2026 - Taznakht
let products = JSON.parse(localStorage.getItem('sam_products')||'[]');
let clients = JSON.parse(localStorage.getItem('sam_clients')||'[]');
let sales = JSON.parse(localStorage.getItem('sam_sales')||'[]');

if(products.length===0){
products=[
{name:'Ciment 50kg',price:85,stock:40},
{name:'Fer 12mm',price:95,stock:30},
{name:'Sable - Camion',price:450,stock:5},
{name:'Gravier',price:400,stock:8}
];
saveAll();
}
function saveAll(){
localStorage.setItem('sam_products',JSON.stringify(products));
localStorage.setItem('sam_clients',JSON.stringify(clients));
localStorage.setItem('sam_sales',JSON.stringify(sales));
}
function go(page){window.location.href=page;}
function backHome(){window.location.href='index.html';}
function format(n){return n.toLocaleString('fr-MA')+' DH';}
