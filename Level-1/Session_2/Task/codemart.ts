/*
 * Part 0 - The Buggy JavaScript

 *function calculateOrderTotal(items, discount){
    let total=0;

    for (i in items){
        total+= items.price*items.quantity;
    }
    return total- discount;


}

let order={
    customer : 'Layla',
    items:[
        {price:"250 EGP", quantity:2},{price:"100 EGP", quantity:1},
    ]
};

console.log(calculateOrderTotal(order.items, '50'));
console.log(order.shippingAddress.city);

//because javascript has no compile-time checking

 */
// ============================================================
// Part 1 - Add Types
// ============================================================

// function calculateOrderTotal(items: {price:number, quantity:number}[], discount:number):number{
//     let total=0;

//     for (let i of items){
//         total+= (i.price)*(i.quantity);
//     }
//     return total- discount;


// }

// let order={
//     customer : 'Layla',
//     items:[
//         {price:"250 EGP", quantity:2},{price:"100 EGP", quantity:1},
//     ]
// };

// console.log(calculateOrderTotal(order.items, "50"));
// console.log(order.shippingAddress.city);



// ============================================================
// Part 2 - Order Status
// ============================================================

type orderStatus = "pending"|"shipped"|"delivered"|"cancelled";

function canCancelOrder(status: orderStatus): boolean{
    
    return status=="pending"|| status=="shipped";

}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("shipped"));
//console.log(canCancelOrder("refunded"));


// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin= [ aisle:number, shelf: number];

let v1: WarehouseBin=[4,12];
console.log(v1)

//let v2: WarehouseBin=[12, "A"];



// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //

interface Product{
    id: string, 
    name: string, 
    price: number, 
    costPrice: number
}

interface OrderItem{
    product: Product,
    quantity: number
}

interface Order{
    id: string, 
    customer: string, 
    items: OrderItem[],
    status: orderStatus,
    shippedAt?: string, 
    readonly createdAt:string
}

// b) Create some data //

let product: Product={
id: "101", 
name: "egg",
price: 50, 
costPrice:35
}

let pendingOrder: Order={
    id:"002",
    customer:"Layla",
    createdAt: new Date().toISOString(),
    status: "pending",
    items: [
        {
            product: product,
            quantity: 3
        }
    ]
}


// c) Ship it //
pendingOrder.status="shipped";
pendingOrder.shippedAt= new Date().toISOString();
console.log(pendingOrder)

//pendingOrder.status="refunded";

// d) Test `readonly` //

//pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0): number{

    let total= 0;
    for(let i of items){
        total+= i.product.price * i.quantity;
    }
    
    return total- discount; 
}

console.log(calculateOrderTotal(pendingOrder.items))


// ============================================================
// Part 5 - Type Narrowing
// ============================================================

function findProductById(id: string|number): Product |undefined{
    let searchId = typeof id === "number" ? String(id):id;
    
    if(product.id==searchId){
        return product;
    }
    
    return undefined;
}

let p1= findProductById("101");
if(p1){
    console.log(p1);
}else{
    console.log("Product not found");
}

let p2= findProductById(101);
if(p2){
    console.log(p2);
}else{
    console.log("Product not found");
}




// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(items:T[]): T | undefined{
    return items[0];
}

console.log(getFirst(['paper', 'bag']))
console.log(getFirst([]))

interface ApiResponse<T> {
    data: T;
    message: string;
}

let orderResponse: ApiResponse<Order> ={
    data: pendingOrder,
    message: "Order retrieved"
}

let productResponse: ApiResponse<Product> ={
    data: product,
    message: "Product retrieved"
}

console.log(orderResponse);
console.log(productResponse);

// let NoResponse: ApiResponse<Product> ={
//     data: "product",
//     message: "Product retrieved"
// }



// ============================================================
// Part 7 - Utility Types
// ============================================================


type newProduct =Omit<Product, "id">;
type ProductReview= Pick<Product, "id"|"name"> ;
type ProductUpdate=Partial<Omit<Product, 'id'>> ;
type PublicProduct= Omit<Product, "costPrice">;

let p3: newProduct = {
    name: "Apple",
    price: 50,
    costPrice:45
}

let p4: ProductReview = {
    id: "101",
    name: "egg",
}

let p5: ProductUpdate = {
    name:"banana",
    price:25,
    costPrice:20
}

let p6: PublicProduct = {
    id: '101',
    name: "egg",
    price: 50
}

console.log(p3);
console.log(p4);
console.log(p5);
console.log(p6);


function createProduct (input: newProduct): Product{
    return{
        id:"104",
        name: "bag",
        price: 100,
        costPrice: 80 
    }
}

function updateProduct(product: Product, changes: ProductUpdate): Product{
        return{
            ...product,
            ...changes
        }
}

let up= updateProduct(product, {price: 70});

//original price
console.log("Original price: ", product.price);
//updated price
console.log("Updated price: ", up.price);

function toPublicProduct(product: Product): PublicProduct{
return{ 
    id: product.id, 
    name: product.name, 
    price: product.price
};
}

let pubProduct= toPublicProduct(product);
console.log(pubProduct);

//console.log(pubProduct.costPrice)