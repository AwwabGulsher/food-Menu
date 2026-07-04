
let resturentMenu = [
    
    
    //     //   softDrinks
   
{
        Image: "https://updateshop.cdn.shoprenter.hu/custom/updateshop/image/cache/w900h900wt1q100/product/Tovabbi/Fizz-up-udito-lime_wp1.jpg.webp?lastmod=0.1752575307",
        title: "fizzup",
        categry: "beverages",
        price: 100,
    },

    {
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFMrSKNyWH4eYMMoqkaYWzk5FLlqO2nRNqGjNXOmrobQ&s=10",
        title: "pakola",
        categry: "beverages",
        price: 100,
    },
    
    {
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFwwEmwNNVwBTvRRXHjT8phADa3gDBoMjirHhFDJ7IyQ&s=10",
        title: "Cola next",
        categry: "beverages",
        price: 100,
    },
    
    
    {
        // Break Fast 
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUphfH3wEkUnbmlaE15d6rxEJUMGym28Nmev_dmd2JFg&s=10",
        title: "Halwa Puri",
        categry: "BreakFast",
        price: 100,
    },
    {
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2miv3MDv1hiA_1f7UKeSymNbPR7giRWmYg5c1NIRjlA&s=10",
        title: "chai paratha",
        categry: "BreakFast",
        price: 120,
    },

    {
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpUdVypEsb-9ge2BRPt8OYW7WdyD1L6FAwslaBmr5Eqw&s=10",
        title: "chese paratha",
        categry: "BreakFast",
        price: 270,
    },
    //     //  lunch
    {
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiQq231csBaXFsLuDcKYWbOQxN2XuCfgVDHgh7f9hnqHgVgbEG3qioWWE&s=10",
        title: "Biryani",
        categry: "lunch",
        price: 250,
    },
    {
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Ug5OJWVQlM4afEXComi7f8ZLEpEVKl1H7gZygQ58Vw&s=10",
        title: "Korma",
        categry: "lunch",
        price: 270,
    },
    
    {
        Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFNuAQYMaihGGak8wyiqbzPUUaBzVsSsqzflqJz68WZA&s=10",
        title: "Karhai",
        categry: "lunch",
        price: 320,
    },
]

// btns
const myhtml=(data)=>{
 return ` <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">
               <div class="imageParent  h-[200px] w-full rounded">
                 <img src=${data.image} alt="" class="h-full  w-full object-contain ">
               </div>
                <h3 class="font-bold text-2xl">${data.title}</h3>
                <p class="font-semibold text-gray-500">${data.description}</p>
                <button class="py-2 px-6 bg-yellow-400 rounded font-bold cursor-pointer">${data.price}</button>
            </div>`;
}



let allmenu = document.querySelector("#allmenu")
  let beverages=document.querySelector("#beverages")
let lunch=document.querySelector("#lunch")
let inp = document.querySelector("#input")
let search=document.getElementById("searchBtn")
search.addEventListener("click",function(){

   if (!input.value.trim());
 

    if (!input.value.trim()) return alert("please fill the input...");

  let searchValue = input.value;

  let myMenuHTML = resturentMenu.filter((item) => {
    if (item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.title.toLowerCase() == searchValue.toLowerCase()){
    }
    return item;
});
    let = resturentMenu.map((item)=>{
        return myhtml(item)
    })

})
  


allmenu.addEventListener("click",function(){
    const myMenuHTML = resturentMenu.map(function (item) {
        const myCard = 
        ` <div class="cardParent flex flex-wrap justify-evenly gap-5">
        <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">                
        <div class="imageParent  h-[200px] w-full rounded">
                        <img src="${item.Image}"
                            alt="" class="h-full  w-full object-contain ">
                            </div>
                            <h3 class="font-bold text-2xl" id="Cp">${item.title}</h3>
                            <button class="py-2 px-6 bg-yellow-700 rounded font-bold cursor-pointer">${item.price}</button>
                            </div>
                            </div>`
                            
                            return myCard;
                            
                        })
         let cardParent = document.querySelector(".cardParent").innerHTML = myMenuHTML.join(" ")
})


function breakfastHandler(){
//      const myMenuHTML= resturentMenu.filter(function(item){
//        return  item.categry=="BreakFast";
//      }).map(function(item){

//  const myCard = 
//         ` <div class="cardParent flex flex-wrap justify-evenly gap-5">
//         <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">                
//         <div class="imageParent  h-[200px] w-full rounded">
//                         <img src="${item.Image}"
//                             alt="" class="h-full  w-full object-contain ">
//                             </div>
//                             <h3 class="font-bold text-2xl" id="Cp">${item.title}</h3>
//                             <button class="py-2 px-6 bg-yellow-700 rounded font-bold cursor-pointer">${item.price}</button>
//                             </div>`
                            
//                             return myCard;
                            
//                         })
                        
    //   let cardParent = document.querySelector(".cardParent").innerHTML = myMenuHTML
    allinOne("breakfast")
}

lunch.addEventListener("click",function(){
// const myMenuHTML= resturentMenu.filter(function(item){
//        return  item.categry=="lunch";
//      }).map(function(item){

//  const myCard = 
//         ` <div class="cardParent flex flex-wrap justify-evenly gap-5">
//         <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">                
//         <div class="imageParent  h-[200px] w-full rounded">
//                         <img src="${item.Image}"
//                             alt="" class="h-full  w-full object-contain ">
//                             </div>
//                             <h3 class="font-bold text-2xl" id="Cp">${item.title}</h3>
//                             <button class="py-2 px-6 bg-yellow-700 rounded font-bold cursor-pointer">${item.price}</button>
//                             </div>`
                            
//                             return myCard;
                            
//                         })
      allinOne("lunch")
})


beverages.addEventListener("click",function(){
//     const myMenuHTML= resturentMenu.filter(function(item){
//        return  item.categry=="beverages";
//      }).map(function(item){

//  const myCard = 
//         ` <div class="cardParent flex flex-wrap justify-evenly gap-5">
//         <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">                
//         <div class="imageParent  h-[200px] w-full rounded">
//                         <img src="${item.Image}"
//                             alt="" class="h-full  w-full object-contain ">
//                             </div>
//                             <h3 class="font-bold text-2xl" id="Cp">${item.title}</h3>
//                             <button class="py-2 px-6 bg-yellow-700 rounded font-bold cursor-pointer">${item.price}</button>
//                             </div>`
                            
//                             return myCard;
                            
//                         })
//          let cardParent = document.querySelector(".cardParent").innerHTML = myMenuHTML
    allinOne("beverages")
})

 function allinOne(categry){
 const myMenuHTML= resturentMenu.filter(function(item){
       return  item.categry.toLocaleLowerCase()==categry.toLocaleLowerCase();
     }).map(function(item){

 const myCard = 
        ` <div class="cardParent flex flex-wrap justify-evenly gap-5">
        <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">                
        <div class="imageParent  h-[200px] w-full rounded">
                        <img src="${item.Image}"
                            alt="" class="h-full  w-full object-contain ">
                            </div>
                            <h3 class="font-bold text-2xl" id="Cp">${item.title}</h3>
                            <button class="py-2 px-6 bg-yellow-700 rounded font-bold cursor-pointer">${item.price}</button>
                            </div>`
                            
                            return myCard;
                            
                        })
      let cardParent = document.querySelector(".cardParent").innerHTML = myMenuHTML.join(" ")
 }

 