$(document).ready(function() {

    $(".details-btn").click(function() {

        var targetId = $(this).attr("data-target");

        $("#" + targetId).toggle();

        if ($("#" + targetId).is(":visible")) {
            $(this).text("إخفاء");
        } else {
            $(this).text("تفاصيل");
        }
    });


    $("#addAppForm").on("submit", function(event) {
        event.preventDefault();

        var appName = $("#appname").val().trim();       
        var companyName = $("#companyname").val().trim(); 
        var website = $("#website").val().trim();        
        var category = $("#category").val();              
        var description = $("#description").val().trim();
        var isFree = $("select[name='free']").val();

        var appNameRegex = /^[A-Za-z]+$/;

        var companyRegex = /^[A-Za-z ]+$/;


        if (appName === "") {
            alert("Application Name is required.");
            $("#appname").focus();
            return false; 
        }
        if (!appNameRegex.test(appName)) {
            alert("Application Name must contain English letters only with NO spaces.");
            $("#appname").focus();
            return false;
        }

        if (companyName === "") {
            alert("Company is required.");
            $("#companyname").focus();
            return false;
        }
        if (!companyRegex.test(companyName)) {
            alert("Company must contain English letters only (spaces allowed).");
            $("#companyname").focus();
            return false;
        }

        if (website === "") {
            alert("Website is required.");
            $("#website").focus();
            return false;
        }

        try {
            new URL(website);
        } catch (e) {
            alert("Please enter a valid URL for the website (e.g. https://example.com).");
            $("#website").focus();
            return false;
        }

        if (!category) {
            alert("Please select a category.");
            $("#category").focus();
            return false;
        }

        if (description === "") {
            alert("Please provide a short description.");
            $("#description").focus();
            return false;
        }

        alert("تم إدخال المعلومات بنجاح، سيتم الانتقال إلى صفحة التطبيقات.")
        window.location.href = "apps.html"; 
    });

});