$(document).ready(function() {
    $("#toggle1").click(function() {
        $("#toggle2").toggle();
    });

    $("#fade1").click(function() {
        $("#fade2").fadeToggle();
    });

    $("#fadeTo1").click(function() {
        $("#fadeTo2").fadeTo("slow", 0.25);
    });

    $("#slide1").click(function() {
        $("#slide2").slideToggle();
    });
});