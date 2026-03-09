$(document).ready(function () {
    
    $('[data-bs-toggle="tooltip"]').tooltip();

    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $("#mainNavbar").removeClass("bg-logo-dark").addClass("navbar-scrolled");
        } else {
            $("#mainNavbar").addClass("bg-logo-dark").removeClass("navbar-scrolled");
        }
    });

    $("#home .container").append("<span class='badge bg-warning text-dark position-absolute top-0 end-0 m-3 mt-5'>2026</span>");

    $("#toggleAboutBtn").click(function() {
        $("#aboutContent").slideToggle();
    });

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $("#backToTop").fadeIn();
        } else {
            $("#backToTop").fadeOut();
        }
    });

    $("#backToTop").click(function () {
        $("html, body").animate({ scrollTop: 0 }, "fast");
    });

    $("#activitiesRow").append(`
        <div class="col-md-4">
            <div class="card h-100 shadow-sm border-0 act-card new-added">
                <div class="card-body p-4">
                    <i class="bi bi-trophy display-4 text-warning mb-3 d-block"></i>
                    <h4 class="card-title fw-bold">Hackathons & Events</h4>
                    <p class="card-text text-muted">Organizing and competing in national tech events.</p>
                </div>
            </div>
        </div>
    `);

    $(".delete-btn").click(function(e) {
        e.stopPropagation(); 
        let name = $(this).siblings(".card-title").text();
        if (name === "Hassan Farsi") {
            alert("You cannot delete the Leader!");
        } else {
            $(this).closest(".col-md-3").fadeOut(function() { $(this).remove(); });
        }
    });

    $(".section-title").css("color", "#0d6efd");

    $(".comp-card").first().find(".card-title").append(' <span class="badge bg-danger fs-6 align-middle ms-2">NEW</span>');

    $(".card").hover(
        function () { $(this).stop().animate({ marginTop: "-10px" }, 200); },
        function () { $(this).stop().animate({ marginTop: "0px" }, 200); }
    );

    $(".team-card").click(function() {
        let memberName = $(this).find(".card-title").text();
        alert("You clicked on " + memberName);
    });

    $(".card").dblclick(function() {
        $(this).css({"transform": "scale(1.05)", "transition": "transform 0.3s"});
    });

    $(document).keydown(function(e) {
        if(e.key === "d" || e.key === "D") {
            $("body").toggleClass("dark-mode");
        }
    });

    $(window).scroll(function() {
        $(".fade-section").each(function() {
            let topOfElement = $(this).offset().top;
            let bottomOfWindow = $(window).scrollTop() + $(window).height();
            if (bottomOfWindow > topOfElement + 50) {
                $(this).css("opacity", "1");
            }
        });
    });

    $("#slidingBanner").slideDown(1000).delay(4000).slideUp(1000);

    let heroText = "From Code to Reality";
    let i = 0;
    function typeWriter() {
        if (i < heroText.length) {
            $("#heroTitle").append(heroText.charAt(i));
            i++;
            setTimeout(typeWriter, 100); 
        }
    }
    typeWriter();

    $(window).scroll(function() {
        let scrollPercent = ($(window).scrollTop() / ($(document).height() - $(window).height())) * 100;
        $("#scrollProgressBar").css("width", scrollPercent + "%");
    });

    $(".team-card").click(function() {
        $(this).css("border", "3px solid #0d6efd")
               .parent().siblings().find('.team-card').css("border", "none");
    });

    $(".act-card").first().css("border-top", "5px solid #0d6efd");
    $(".act-card").last().css("border-top", "5px solid #198754");

    $(".inner-btn").click(function(e) {
        e.preventDefault();
        if(!$("body").hasClass("dark-mode")){
             $(this).parent().parent().css("background-color", "#e2e3e5");
        }
    });

    let totalCards = $(".card").length;
    $("#activitiesTitle").append(` <small class="text-muted fs-6">(${totalCards} items)</small>`);

    $("#heroDesc").hide().css("color", "#ffc107").fadeIn(2500);

    $(".new-added").css("background-color", "#f8f9fa").slideUp(500).slideDown(500);

    $(".card").css({
        "border-radius": "15px",
        "overflow": "hidden"
    });

    let bgImages = ["url('917b3a09c08ebe73ea2b32f41cff6c13-845x475.jpeg')", "url('com.jpeg')"];
    let bgIndex = 0;
    
    $("#home").css("background-image", "linear-gradient(rgba(11, 25, 44, 0.6), rgba(11, 25, 44, 0.9)), " + bgImages[0]);
    
    setInterval(function() {
        bgIndex = (bgIndex + 1) % bgImages.length;
        $("#home").css("background-image", "linear-gradient(rgba(11, 25, 44, 0.6), rgba(11, 25, 44, 0.9)), " + bgImages[bgIndex]);
    }, 6000);

    $(window).scroll(function() {
        let scrollPos = $(this).scrollTop();
        $("#home").css("background-position", "center " + (scrollPos * 0.5) + "px");
    });

    setTimeout(function() {
        $("#promoModal").modal('show');
    }, 10000);

    let lockShown = false;
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300 && !lockShown) {
            $("#scrollLockOverlay").css("display", "flex").hide().fadeIn(400);
            $("body").css("overflow", "hidden");
            lockShown = true;
        }
    });

    $("#unlockBtn").click(function() {
        $("#scrollLockOverlay").fadeOut(400);
        $("body").css("overflow", "auto");
    });

    $("#darkModeToggle").click(function() {
        $("body").toggleClass("dark-mode");
        if ($("body").hasClass("dark-mode")) {
            $(this).text("☀️ Light Mode");
        } else {
            $(this).text("🌙 Dark Mode");
        }
    });
});