
let num=0;
let strnum="";
let operated=false;

let screen=document.querySelector('.screen');

screen.innerHTML=`<h1 id="result">${strnum}</h1>`;

let C=document.querySelector('#clear');

C.addEventListener('click', function() {
    strnum="";
    screen.innerHTML = `<h1 id="result">${strnum}</h1>`;
});

let bs=document.querySelector('#backspace');

bs.addEventListener('click', function() {
        strnum = strnum.slice(0, -1);
        screen.innerHTML = `<h1 id="result">${strnum}</h1>`;
})

let one=document.querySelector('#one');
let two=document.querySelector('#two');
let three=document.querySelector('#three');
let four=document.querySelector('#four');
let five=document.querySelector('#five');
let six=document.querySelector('#six');
let seven=document.querySelector('#seven');
let eight=document.querySelector('#eight');
let nine=document.querySelector('#nine');
let zero=document.querySelector('#zero');
let plus=document.querySelector('#add');
let minus=document.querySelector('#subtract');
let multiply=document.querySelector('#multiply');
let divide=document.querySelector('#divide');
let equal=document.querySelector('#equal');

function updateScreen(value) 
{
    if (typeof value === 'string') {
        operated = false;

        if(strnum.at(-1) === '+' || strnum.at(-1) === '-' || strnum.at(-1) === '*' || strnum.at(-1) === '/')
        {
            strnum = strnum.slice(0, -1);
        }
        if (value === '+') { 
            strnum = strnum+ '+';
            screen.innerHTML = `<h1 id="result">${strnum} </h1>`;
            return;
        }
        if (value === '-') {
            strnum = strnum + '-';
            screen.innerHTML = `<h1 id="result">${strnum}  </h1>`;
            return;
        }
        if (value === '*') {
            strnum = strnum + '*';
            screen.innerHTML = `<h1 id="result">${strnum} </h1>`;
            return;
        }
        if (value === '/') {
            strnum = strnum + '/';
            screen.innerHTML = `<h1 id="result">${strnum} </h1>`;
            return;
        }
        
    }
    else
    {
        if (operated) {
            strnum = "";
            operated = false;
            num = 0;
        }
        num =num*10 + value;
        strnum += value.toString();
        screen.innerHTML = `<h1 id="result">${strnum}</h1>`;
        
    }
    
}

one.addEventListener('click', function() { updateScreen(1); });
two.addEventListener('click', function() { updateScreen(2); });
three.addEventListener('click', function() { updateScreen(3); });
four.addEventListener('click', function() { updateScreen(4); });
five.addEventListener('click', function() { updateScreen(5); });
six.addEventListener('click', function() { updateScreen(6); });
seven.addEventListener('click', function() { updateScreen(7); });
eight.addEventListener('click', function() { updateScreen(8); });
nine.addEventListener('click', function() { updateScreen(9); });
zero.addEventListener('click', function() { updateScreen(0); });

plus.addEventListener('click', function() {updateScreen('+')});
minus.addEventListener('click', function() {updateScreen('-')});
multiply.addEventListener('click', function() {updateScreen('*')});
divide.addEventListener('click', function() {updateScreen('/')});

equal.addEventListener('click', function() {
    num=eval(strnum);
    operated = true;
    screen.innerHTML = `<h1 id="result">${num}</h1>`;
    strnum = num.toString();

})
