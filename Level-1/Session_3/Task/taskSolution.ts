/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version

function cookRice(){

   console.log("Rice starting...");

   for(let i= 0; i<500000000; i++){

   }

   console.log("Rice done!");
}


// Non-blocking version

function  cookRiceasync(){
      console.log("Rice starting...");

   setTimeout(()=>{
      console.log("Rice done!");
   },1000)

}

cookRice();
console.log("Am Farouk yells at the next customer");


cookRiceasync();
console.log("Am Farouk yells at the next customer")


// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(Callback: (data:any)=>void){
   console.log("Calling the rice supplier...");

   setTimeout(()=>{
         Callback("Rice delivered!");
   },1000)
}

orderRice((message) => {
   console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");



// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

const koshariOrder = new Promise((resolve, reject)=>{

   setTimeout(()=>{
      resolve("Order ready! 🍝");
   }, 2000)
})

koshariOrder.then((value)=>{
   console.log(value)
})
.catch((error)=>{
   console.log(error);
});

const sauceOrder = new Promise((resolve, reject)=>{
   reject("We're out of da2a!");
})

sauceOrder.catch((error)=>{
   console.log(error);
})


// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(){
   const p1= new Promise((resolve, reject)=>{
      setTimeout(()=>{
         resolve("Rice ready");
      },1000)
   });
   return p1;
}

function getChickpeas(rice:any){
   const p2= new Promise((resolve, reject)=>{
      setTimeout(()=>{
         resolve("Chickpeas ready, rice was: " + rice);
      },1000)
   });
   return p2;
}

function getSauce(chickpeas:any){
   const p3= new Promise((resolve, reject)=>{
      setTimeout(()=>{
         resolve("Sauce added, previous: " + chickpeas);
      },1000)
   });
   return p3;
}

getRice()
   .then((rice)=>getChickpeas(rice))
   .then((chickpeas)=>getSauce(chickpeas))
   .then((result)=>{console.log(result)})
   .catch((error)=>{console.log(error)});


// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari(){
   try{
      const rice= await getRice();
      const chickpeas= await getChickpeas(rice);
      const result =await getSauce(chickpeas);
      console.log(result);
   }catch(error){
      console.log(error);
   }
}

makeKoshari();



