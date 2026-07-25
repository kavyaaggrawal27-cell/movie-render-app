// // let products = [
// //   { id: 1, name: "Laptop", category: "Electronics", price: 60000, stock: true },
// //   { id: 2, name: "Phone", category: "Electronics", price: 25000, stock: true },
// //   { id: 3, name: "Shoes", category: "Fashion", price: 3000, stock: false },
// //   { id: 4, name: "T-Shirt", category: "Fashion", price: 1000, stock: true },
// //   { id: 5, name: "Watch", category: "Accessories", price: 5000, stock: true },
// //   { id: 6, name: "Headphones", category: "Electronics", price: 4000, stock: false },
// //   { id: 7, name: "Bag", category: "Fashion", price: 2000, stock: true }
// // ];

// // let h1 = document.querySelector("h1")
// // let div = document.querySelector("div")
// // let input = document.querySelector("input")

// // // let re =  products.filter((pro)=> {
// // //   return pro.category === "Electronics"
// // // })

// // // let hehe = () =>  re.forEach((ree)=> {
// // //   let h2 = document.createElement("h1")
// // //   h2.innerText = ree.name
// // //   div.append(h2)
// // // });
// // //  hehe();


// // // let re =  products.filter((pro)=> {
// // //   return pro.stock === true
// // // })


// // let cart = []

// // // let pro = ()=> products.reduce((arr, prr)=> {
// // //   return prr.price + arr
// // // }, 0)


 

// // let hehe = () =>  products.forEach((ree)=> {
// //   let but = document.createElement("button")
// //   but.innerText = " add to curt"
// //   let p = document.createElement("span")
// //   let h2 = document.createElement("h1")
// //   p.innerText = ree.category
// //   h2.innerText = ree.name + "     :"
// //   h2.append(p)
// //   h2.append(but)

// //   but.addEventListener("click" ,() => {
// //     h2.innerText = ""
// //     cart.push(ree)
// //     console.log(cart)
// //     total = calcu();
    
// //   })

// //   div.append(h2)
// // });

// // hehe();
// // let total = 0;
// // let calcu = () =>  cart.reduce((pree, arr)=> {

// //   return arr.price + pree

// // },0)

// // total = calcu();




// // let check;
// // let high = () => {
// // check = cart[0].price



// // cart.forEach((car)=> {


// //   if(check < car.price ){
// //     check = car.price
// //   }

  


// // })
 
// // } 

// // let see;
// // let low = () => {
// // see = cart[0].price

// // cart.forEach((car)=> {

// //   if(see > car.price ){
// //     see = car.price
// //   }

  


// // })
// // }
// // kavya = ()=> {
  
// //   low();
// //   high();
// //   console.log("your total amount is :", total)
// //   console.log("expansive product :", check)
// //   console.log("cheapest produst is : ", see)

// // }


// // // let nam = []
// // // let names =  products.forEach((neww)=> {
// // //   nam.push(neww.name)
// // // })


// // // input.addEventListener("input",() => {
// // //   if(input.value === ""){
// // //     div.innerHTML = "";
// // //   }
// // //   div.innerHTML = "";

 
  
// // // let nep = nam.filter(ele => ele.toLowerCase().includes(input.value.toLowerCase()))
  
// // //  let faah = () =>  products.forEach((ree)=> {
// // //   let but = document.createElement("button")
// // //   but.innerText = " add to curt"
// // //   let p = document.createElement("span")
// // //   let h2 = document.createElement("h1")

// // //   p.innerText = ree.category
// // //   h2.innerText = ree.name + "     :"
// // //   h2.innerText = nep

// // //   h2.append(p)
// // //   h2.append(but)
// // //   h2.append(nep)

// // //   but.addEventListener("click" ,() => {
// // //     h2.innerText = ""
// // //     cart.push(ree)
// // //     console.log(cart)
// // //     total = calcu();
    
// // //   })

// // //   div.append(h2)
// // // });
// // //   // h2.innerText = nep
// // //   // div.append(h2)
  

// // // } ) 


// let prices = [1000, 5000, 2000, 7000];

// let check = ()=> prices.reduce((arr,crr)=> {
//   return  arr + crr
  
// },0)

// let total = check();

// let high = prices[0]
// let hig = 0
// let nek = prices.forEach((fork) => {
//   if(high < fork){
//     high = fork
//   }
// })

// let cch = prices.reduce((arr,crr)=>{
//   if(arr < crr){
//     arr = crr
//   }
//   return arr
// },prices[0])
// hig = cch
// console.log(high)
// console.log(hig)

// let low = prices[0]

// let lower = prices.forEach((fork) => {
//   if(low > fork){
//     high = fork
//   }
// })

// console.log(low)

// let love = prices.reduce((arr,crr)=> {
//   if(arr > crr){
//     arr = crr
//   }
//   return arr
// },prices[0])

// let lover = love
// console.log(lover)


// let students = [
//  {name:"A", marks:80},
//  {name:"B", marks:60},
//  {name:"C", marks:95},
//  {name:"D", marks:40}
// ]


// let avg = students.reduce((arr,crr)=> {
//   return arr + crr.marks
// },0)

// let averege = avg/students.length
// console.log(averege)
// let see= 0

// let avgg = () => students.forEach((all)=> {
//   see += all.marks
//   // aav = see/students.length
//   // console.log(see)
// })

// avgg();
// let aav = see/students.length
// console.log(aav)

// let hhg = students[0].marks
// students.reduce((arr,crr)=> {
//   if(hhg < crr.marks){
//     hhg = crr
//   }
// },0)

// console.log(hhg)

// let h = [
//  {name:"Laptop", price:60000},
//  {name:"Phone", price:25000},
//  {name:"Watch", price:5000}
// ]



let input = document.querySelector("input")
let divv = document.querySelector(".mov");
let count = document.querySelector(".count");
let favo = document.querySelector(".favo");



let movies = [
  { id: 1, title: "Interstellar", genre: "Sci-Fi", rating: 9.5 },
  { id: 2, title: "Inception", genre: "Sci-Fi", rating: 9.2 },
  { id: 3, title: "John Wick", genre: "Action", rating: 8.8 },
  { id: 4, title: "The Batman", genre: "Action", rating: 8.5 },
  { id: 5, title: "Your Name", genre: "Anime", rating: 9.0 },
  { id: 6, title: "Spirited Away", genre: "Anime", rating: 9.4 },
  { id: 7, title: "Titanic", genre: "Romance", rating: 8.1 },
  { id: 8, title: "Oppenheimer", genre: "Drama", rating: 9.1 }
];



let favorites = []

let check = 0
let div;
let fav;
let p;
let h1;
let haha;



let re  = (arrey) => {
  divv.innerHTML = ""
   arrey.forEach((ele)=> {
    
  p = document.createElement("p");


  h1 =  document.createElement("h3");
  h2 =  document.createElement("h3");

  fav = document.createElement("button");
  div = document.createElement("div");
  fav.innerText = "⭐ favorite"
  h1.innerText = `🎬 ${ele.title}`

  h2.innerText = `📂 genre : ${ele.genre}`
  p.innerText = `rating : ⭐ ${ele.rating}`
  p.prepend(h2)
  p.prepend(h1)
  div.append(p)
  div.append(fav)
  p.classList.add("tap")
  div.classList.add("sap")
  divv.append(div)
  console.log(div)


    fav.addEventListener("click" , (event)=> {
      
     let currentbut = event.target
    

     

  
  
  // console.log(unique)
  // console.log(favorites)

      
      if(currentbut.innerText ===  `⭐ favorite`){
        currentbut.innerText = `❤️ remove favorite`
        check++
        count.innerText = ` favorite :${check}`
         favorites.push(ele.title)
         kavya();
        
  
      }
      else if(currentbut.innerText === `❤️ remove favorite`){
        currentbut.innerText = `⭐ favorite`
        check--
        count.innerText = ` favorite :${check}`
        favorites = favorites.filter(ell => ell !== ele.title)
        kavya();

      



      }





   
     console.log(favorites)
    //  favorites.forEach((forr)=> {
    //   pp = document.createElement("p");
    //   favo.innerHTML = ""
    //   pp.innerText = ""

    //   pp.innerText = forr
    //   favo.append(pp)

    //  })









  
  // favorites.push(ele.title)
  // let unique = [...new Set(favorites)];
  // console.log(unique)
  // console.log(favorites)


  
  // if(unique.length > arr){
  //   check++
  //   count.innerText = ` favorite :${check}`

  //   arr++
      
  // }



  })
  
  })

 
  
      
 

  
  




}

kavya = () => {

favo.innerHTML = ""
favorites.forEach((forr) => {
   pp = document.createElement("p");
      pp.innerText = forr
      favo.append(pp)
})
}
re(movies);



    input.addEventListener("input", ()=> {



     

    
    // let filter  = movies.filter((item) => item.title.toLowerCase().includes(input.value.toLowerCase()) )
    let filter  = movies.filter((item) => {
     return item.title.toLowerCase().includes(input.value.toLowerCase()) || item.genre.toLowerCase().includes(input.value.toLowerCase())
    //  return item.title.toLowerCase().includes(input.value.toLowerCase())


    
    // let filterrr  = movies.filter((itemm) => itemm.genre.toLowerCase().includes(input.value.toLowerCase()))

    
  
    // re(filterrr);
     
    })

      re(filter);
 
})








// let divv = document.querySelector("div");

// let students = [
//  {name:"Kavya", marks:91},
//  {name:"Rahul", marks:45},
//  {name:"Aman", marks:82}
// ]


// showing = (array) => {
//    divv.innerHTML = ""
//   array.forEach(ele => {
    
//     let p = document.createElement("p")
   


//     p.innerText = `name : ${ele.name} | marks : ${ele.marks}`
//     divv.append(p)
//   });
// }

// let filterr = students.filter(fill => fill.marks > 50)



// showing(students)
// showing(filterr)

  

