const start=document.getElementById('start');
    const stop=document.getElementById('stop');
    
    let changecolor;
    start.addEventListener('click',()=>{
        changecolor=setInterval(()=>{
            let r=Math.round(Math.random()*(255-0+1)+0);
            let g=Math.round(Math.random()*(255-0+1)+0);
            let b=Math.round(Math.random()*(255-0+1)+0);
            document.body.style.backgroundColor=`rgb(${r},${g},${b})`;
        },200);
    })
    stop.addEventListener('click',()=>{
        clearInterval(changecolor);
    })