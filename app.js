$(document).ready(function() {
    $("#kecid-btn").click(function() {
        $("#kecid-qutu").toggle();
    });

    $("#it-btn").click(function() {
        $("#it-qutu").fadeToggle();
    });

    $("#saffaf-btn").click(function() {
        $("#saffaf-qutu").fadeTo("slow", 0.25);
    });

    $("#surus-btn").click(function() {
        $("#surus-qutu").slideToggle();
    });
});