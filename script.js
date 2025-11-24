//Glowing intensity flicker
setinterval(()=>{
    const text= document.querySelector(".sorry-text");
    text.style.textshadow=`
    0 0${10+Math.random()*35}px #ff4fd8
    `;
},300);