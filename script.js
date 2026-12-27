$(document).ready(function(){
$("section").fadeIn(1000);
$("#topBtn").click(function(){
$("html,body").animate({scrollTop:0},500);
});
$("#year").text(new Date().getFullYear());
});