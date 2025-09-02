const secArrow = document.querySelector('.s'),
    minArrow = document.querySelector('.m'),
    hourArrow = document.querySelector('.h');
hourNum = document.querySelector('.hours'),
    minNum = document.querySelector('.minutes');

function clock() {
    let time = new Date(),
        sec = time.getSeconds(),
        min = time.getMinutes(),
        hour = time.getHours()

    secArrow.style.transform = `rotate(${sec * 6}deg)`
    minArrow.style.transform = `rotate(${min * 6}deg)`
    hourArrow.style.transform = `rotate(${hour * 30}deg)`
    hourNum.innerHTML = hour < 10 ? `0${hour}` : hour
    minNum.innerHTML = min < 10 ? `0${min}` : min

    setTimeout(() =>
        clock()
        , 1000);
}

clock()

const tabsItem = document.querySelectorAll('.tabsItem'),
    tabsContentItem = document.querySelectorAll('.tabsContentItem')

tabsItem.forEach((item, i) => {
    item.addEventListener('click', () => {
        tabsItem.forEach((item, j) => {
            item.classList.remove('active');
            tabsContentItem[j].classList.remove('active')
        })
        item.classList.add('active')
        tabsContentItem[i].classList.add('active')
    })
})

const btnSec = document.querySelector('.stopwatch__seconds'),
    btnMin = document.querySelector('.stopwatch__minutes'),
    btnHour = document.querySelector('.stopwatch__hours'),
    btnStop = document.querySelector('.stopwatch__btn'),
    tabsLink = document.querySelectorAll('.tabsLink__span');



btnStop.addEventListener('click', () => {
    if (btnStop.innerHTML == 'start') {
        btnStop.innerHTML = 'stop'
    } else if (btnStop.innerHTML == 'stop') {
        btnStop.innerHTML = 'clear'
    } else {
        btnStop.innerHTML = 'start'
    }

})

function secundomer() {
    let sec = +btnSec.innerHTML,
        min = +btnMin.innerHTML,
        hour = +btnHour.innerHTML;

    if (btnStop.innerHTML == 'stop') {
        sec++
        if (sec == 60) {
            sec = 0
            min++
        }
        if (min == 60) {
            min = 0
            hour++
        }

        btnSec.innerHTML = sec
        btnMin.innerHTML = min
        btnHour.innerHTML = hour
    }

    setTimeout(() =>
        secundomer()
        , 1000);    
}

secundomer()



btnStop.addEventListener('click', () => {
    if (btnStop.innerHTML == 'start') {
        btnSec.innerHTML = '0'
        btnMin.innerHTML = '0'
        btnHour.innerHTML = '0'
    }
})
