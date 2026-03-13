//ANIMATION
var clickedButton
//Slide Left
$('.forward').on('click', function(e){
    e.preventDefault();
    clickedButton = this;
    item = document.getElementById("mainBody")
    item.classList.toggle('slideLeft');
    item.addEventListener('animationend', slideLeftEndCallback);
});

slideLeftEndCallback = (e) => {
    window.location.href=clickedButton.href;
    //item.removeEventListener('animationend',slideLeftEndCallback);
}

//Slide Right
$('.backward').on('click', function(e){
    e.preventDefault();
    clickedButton = this;
    console.log(clickedButton)
    item = document.getElementById("mainBody")
    item.classList.toggle('slideRight');
    item.addEventListener('animationend', slideRightEndCallback);
});


slideRightEndCallback = (e) => {
    window.location.href=clickedButton.href;
    //item.removeEventListener('animationend',slideRightEndCallback);

}