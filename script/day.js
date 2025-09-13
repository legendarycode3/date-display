

function dateDisplay() {
    const  today = dayjs();

    //Five Days After Today Display Date
    const deliveryDate = today.add(5,'days');
    const result = deliveryDate.format('dddd, MMMM D');
    document.querySelector('.js-display').innerHTML = `5 DAYS AFTER TODAY DISPLAY:  ${result}`;

    // document.getElementById("myLocationDiv").innerHTML = display;
    


    //OneMonth After Today Display Date
    const oneMonthFromTodayDate = today.add(31, 'days');
    const monthDate = oneMonthFromTodayDate.format('MMMM, DD');
    document.querySelector('.js-MonthAfter').innerHTML = `1 MONTH AFTER TODAY DISPLAY:   ${monthDate}`;


    //One-Month Before Today Display Date
    const OneMonthBeforeTodayDate = today.subtract(31, 'days');
    const monthDateBeforeTodayResult = OneMonthBeforeTodayDate.format('MMMM, DD');
    document.querySelector('.js-MonthBefore').innerHTML = `1 MONTH BEFORE TODAY DISPLAY:   ${monthDateBeforeTodayResult} `;  
    

    const dayOfTheWeek = today.add(0, 'days');
    const weekDate = dayOfTheWeek.format('dddd');
    document.querySelector('.js-DayOfWeek').innerHTML = `DAY OF WEEK DISPLAY: ${weekDate}`;
}


function isWeekend(date) {
    const weekend = dayjs();
    const daysInWeekend = weekend.add(3, 'days');
    date = daysInWeekend.format('dddd');

    if(date === 'saturday' || 'Sunday'){
        
        return  document.querySelector('.js-weekend').innerHTML = `${date}`;
    }
    else {
         return  document.querySelector('.js-weekend').innerHTML = ` No ${date}`;
    }
}