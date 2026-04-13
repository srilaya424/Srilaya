// Date constructor
console.log(Date());
function dateAndTime(){
    var date=new Date()
    // console.log(date)
    var hh=date.getHours()
    var mi=date.getMinutes()
    var ss=date.getSeconds()
    console.log(hh,mi,ss);

    // TO GRT DATE
    var dd=date.getDate()
    var mo=date.getMonth()
    var yy=date.getFullYear()
    var dy=date.getDay
    var fullMonth=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"]
    console.log(fullMonth);
    mo=fullMonth[mo]
    console.log(mo);

    var dy=date.getDay()
    var fullday=["Sun", "Mon","Tue","Wen","Thus","Fri","Stur"]
    console.log(fullday);

    dy=fullday[dy]
    console.log(dy);
    // TO GET DAY
    var day=date.getDate()
    console.log(day);
    // TO GET 12 HOURS(AM OR PM)4
    var am_pm="Am"
    if(hh>=12){
        am_pm="Pm"
        hh-=12
    }
    if(hh==0){
        hh=12
    }
    console.log(am_pm);
    
     document.getElementById("time").innerHTML=`${hh}:${mi}:${ss}${am_pm}`
     document.getElementById("date").innerHTML=`${dd}/${mo}/${yy}` 
     document.getElementById("day").innerHTML=dy  
}
dateAndTime()
// setInterval(dateAndTime,1000)