var player = 0;

const regex = new RegExp('^[0-9]$');
document.addEventListener('keydown', enter);

function next_round() {
    const e = document.createElement('div');
    e.setAttribute('class', 'guess');
    const h = document.createElement('div');
    h.setAttribute('class', 'hints');
    const p = document.createElement('div');
    p.setAttribute('class', 'p');
    const i = document.createElement('div');
    i.setAttribute('class', 'i');
    h.appendChild(p);
    h.appendChild(i);
    const d1 = document.createElement('div');
    const d2 = document.createElement('div');
    const d3 = document.createElement('div');
    const d4 = document.createElement('div');
    d1.setAttribute('class', 'digit');
    e.appendChild(d1);
    d2.setAttribute('class', 'digit');
    e.appendChild(d2);
    d3.setAttribute('class', 'digit');
    e.appendChild(d3);
    d4.setAttribute('class', 'digit');
    e.appendChild(d4);

    const e1 = document.createElement('div');
    e1.setAttribute('class', 'guess');
    const h1 = document.createElement('div');
    h1.setAttribute('class', 'hints');
    const p1 = document.createElement('div');
    p1.setAttribute('class', 'p');
    const i1 = document.createElement('div');
    i1.setAttribute('class', 'i');
    h1.appendChild(p1);
    h1.appendChild(i1);
    const dd1 = document.createElement('div');
    const dd2 = document.createElement('div');
    const dd3 = document.createElement('div');
    const dd4 = document.createElement('div');
    dd1.setAttribute('class', 'digit');
    e1.appendChild(dd1);
    dd2.setAttribute('class', 'digit');
    e1.appendChild(dd2);
    dd3.setAttribute('class', 'digit');
    e1.appendChild(dd3);
    dd4.setAttribute('class', 'digit');
    e1.appendChild(dd4);

   
        document.getElementsByClassName('trials1')[0].appendChild(h);
        document.getElementsByClassName('trials1')[0].appendChild(e);

        document.getElementsByClassName('trials2')[0].appendChild(h1);
        document.getElementsByClassName('trials2')[0].appendChild(e1);
    }


function hide(eye,p) {
    if (eye.src.split('/').pop() === 'Eye.svg') {
        eye.setAttribute('src', 'Eye off.svg');
        if (p ===  0) {
            document.getElementById('p1').style.visibility = 'hidden';
        }else{
            document.getElementById('p2').style.visibility = 'hidden';
        }
    }else{
        eye.setAttribute('src', 'Eye.svg');
        if (p ===  0) {
            document.getElementById('p1').style.visibility = 'visible';
        }else{
            document.getElementById('p2').style.visibility = 'visible';
        }
    }
    
}


function whichplayer() {
    let n;
    var el;
    var number;
    if (player === 0) {
        n = document.getElementsByClassName('trials1').length;
        el = document.getElementsByClassName('trials1')[n-1];
        number = document.getElementById('p2').value;
   }else{
        n = document.getElementsByClassName('trials2').length;
        el = document.getElementsByClassName('trials2')[n-1];
        number = document.getElementById('p1').value;
   }

   return {el, number};
}
var d=0;
var trial = '';
function enter(event) {
    var el = whichplayer().el;
    var number = whichplayer().number;
    const key = event.key.toUpperCase();
    if (document.getElementById('p1').value.length === 4 && document.getElementById('p2').value.length === 4) {
        
    if (regex.test(key) && d < 4) {
       el.getElementsByClassName('digit')[d].innerHTML = key;
       trial += key;
       d++;
    }
    if (key === 'ENTER' && trial.length === 4) {
        check(number, trial, el);
    }
}
}

function check(number,guess,el) {
    var e=0, r=0;
    for (let i = 0; i < number.length; i++) {
        for (let j = 0; j < guess.length; j++) {
            if (number[i] === guess[j]) {
                e++;
                if (i === j) {
                    r++;
                }
            }
            
        }
        
    }
    el.getElementsByClassName('p')[0].innerHTML = e;
    el.getElementsByClassName('i')[0].innerHTML = r;
    d= 0;
    trial = '';
    if (player === 0) {
        player = 1;
        document.getElementById('order2').innerHTML = 'Play!';
        document.getElementById('order1').innerHTML = 'Stop!';
    }else{
        player = 0;
        document.getElementById('order1').innerHTML = 'Play!';
        document.getElementById('order2').innerHTML = 'Stop!';
    }
    
}

function play() {
   
}