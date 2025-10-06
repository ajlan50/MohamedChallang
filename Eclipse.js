let menu=document.querySelector('.menu')
let about_Item=document.querySelectorAll('.about_Item')
let sectoin=document.querySelectorAll('section')
let whit_Line=document.querySelector('.whit_Line')
let zoom=document.querySelector('.zoom')
let subMenu = document.getElementById('subMenu');
const menuBar = document.getElementById("menu-bar");

menu.addEventListener('click',function(){

  let list =  menu.children;
    list[1].classList.toggle('my-2')
    list[1].classList.toggle('-translate-x-full')
    list[1].classList.toggle('opacity-0')
    list[0].classList.toggle('rotate-45')
    list[2].classList.toggle('-rotate-45')

    if(menuBar.clientHeight ==0){
      menuBar.style.height = "auto";
      const menuHeight = menuBar.offsetHeight;
      menuBar.style.height = "0";
      setTimeout(function() {
        menuBar.style.height = `${menuHeight}px`;
      }, 0);
    }
    else  menuBar.style.height = `${0}px`

})
window.addEventListener('scroll',function(){
    positioY = window.scrollY; 
   /// console.log(positioY ) // 659
    let secreenHiegth = this.window.innerHeight;
    //console.log(secreenHiegth , whit_Line.offsetTop)
    if(positioY > whit_Line.offsetTop)
    whit_Line.style.height =  `${((positioY - (secreenHiegth / 2) ) + 50 > 0 )?(positioY - (secreenHiegth / 2) ) + 50:0}px`;
   // console.log(positioY - 320);
})

// let myEvent  = document.getElementById('event1');
// let img = document.querySelector('#event1 img')
// console.log(img)
// myEvent.addEventListener('mousemove',(e)=>{
//     const x = e.clientX - e.target.offsetLeft
//     const y = e.clientY - e.target.offsetTop
//     // console.log('x',x , "y",y)
//     // console.log('x',e.offsetX , "y",e.offsetY)

//     img.style.transformOrigin =`${x}px ${y}px)`
//    // img.style.transform = 'scale(2)'
// })

// // myEvent.addEventListener('mouseleave', (e)=>{
// //     img.style.transform =`translate(center ,center)`
// //     img.style.transform = 'scale(1)'
    
// // })
