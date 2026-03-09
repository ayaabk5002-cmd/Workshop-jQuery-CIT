$(document).ready(function () {
    
    // Initialiser les Tooltips
    $('[data-bs-toggle="tooltip"]').tooltip();

    // ========================================================
    // BASIC INTERACTION
    // ========================================================
    // Change navbar background color on scroll
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $("#mainNavbar").removeClass("bg-logo-dark").addClass("navbar-scrolled");
        } else {
            $("#mainNavbar").addClass("bg-logo-dark").removeClass("navbar-scrolled");
        }
    });

    // Add badge dynamically to hero title
    $("#home .container").append("<span class='badge bg-warning text-dark position-absolute top-0 end-0 m-3 mt-5'>2026</span>");

    // Hide/Show a section using a button
    $("#toggleAboutBtn").click(function() {
        $("#aboutContent").slideToggle();
    });

    // Back to Top button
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

    // ========================================================
    // DOM MANIPULATION
    // ========================================================
    // Dynamically add a new activity card (Sujet Hackathons pour compléter les 3 cartes)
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

    // Remove team member EXCEPT Hassan Farsi
    $(".delete-btn").click(function(e) {
        e.stopPropagation(); 
        let name = $(this).siblings(".card-title").text();
        if (name === "Hassan Farsi") {
            alert("You cannot delete the Leader!");
        } else {
            $(this).closest(".col-md-3").fadeOut(function() { $(this).remove(); });
        }
    });

    // Change all section titles' colors
    $(".section-title").css("color", "#0d6efd");

    // Append "New" badge to FIRST competition card only
    $(".comp-card").first().find(".card-title").append(' <span class="badge bg-danger fs-6 align-middle ms-2">NEW</span>');

    // ========================================================
    // EVENTS
    // ========================================================
    // Hover animation to all cards (Bounce effect)
    $(".card").hover(
        function () { $(this).stop().animate({ marginTop: "-10px" }, 200); },
        function () { $(this).stop().animate({ marginTop: "0px" }, 200); }
    );

    // Display alert when team member clicked
    $(".team-card").click(function() {
        let memberName = $(this).find(".card-title").text();
        alert("You clicked on " + memberName);
    });

    // Double-click enlarges a card
    $(".card").dblclick(function() {
        $(this).css({"transform": "scale(1.05)", "transition": "transform 0.3s"});
    });

    // Keyboard event: press 'D' to toggle dark mode
    $(document).keydown(function(e) {
        if(e.key === "d" || e.key === "D") {
            $("body").toggleClass("dark-mode");
        }
    });

    // ========================================================
    // ANIMATIONS
    // ========================================================
    // Fade in sections on scroll
    $(window).scroll(function() {
        $(".fade-section").each(function() {
            let topOfElement = $(this).offset().top;
            let bottomOfWindow = $(window).scrollTop() + $(window).height();
            if (bottomOfWindow > topOfElement + 50) {
                $(this).css("opacity", "1");
            }
        });
    });

    // Sliding announcement banner
    $("#slidingBanner").slideDown(1000).delay(4000).slideUp(1000);

    // Typing animation for hero text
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

    // Scroll progress bar
    $(window).scroll(function() {
        let scrollPercent = ($(window).scrollTop() / ($(document).height() - $(window).height())) * 100;
        $("#scrollProgressBar").css("width", scrollPercent + "%");
    });

    // ========================================================
    // TRAVERSING
    // ========================================================
    // Click team member: highlight it, remove highlight from siblings
    $(".team-card").click(function() {
        $(this).css("border", "3px solid #0d6efd")
               .parent().siblings().find('.team-card').css("border", "none");
    });

    // Style first and last activity cards differently
    $(".act-card").first().css("border-top", "5px solid #0d6efd");
    $(".act-card").last().css("border-top", "5px solid #198754");

    // Use .parent() to change card bg when inner button clicked
    $(".inner-btn").click(function(e) {
        e.preventDefault();
        // Ne change la couleur que si le dark mode n'est pas actif pour éviter un rendu moche
        if(!$("body").hasClass("dark-mode")){
             $(this).parent().parent().css("background-color", "#e2e3e5");
        }
    });

    // Count cards and display dynamically
    let totalCards = $(".card").length;
    $("#activitiesTitle").append(` <small class="text-muted fs-6">(${totalCards} items)</small>`);

    // ========================================================
    // CHAINING PRACTICE
    // ========================================================
    // Hide, change color, and fade in one statement
    $("#heroDesc").hide().css("color", "#ffc107").fadeIn(2500);

    // Animate and style a card using one chained command
    $(".new-added").css("background-color", "#f8f9fa").slideUp(500).slideDown(500);

    // Apply multiple CSS changes to all cards
    $(".card").css({
        "border-radius": "15px",
        "overflow": "hidden"
    });

    // ========================================================
    // ADVANCED EFFECTS & SMART LOGIC
    // ========================================================
    // Background Slider & Parallax
    let bgImages = ["url('917b3a09c08ebe73ea2b32f41cff6c13-845x475.jpeg')", "url('com.jpeg')"];
    let bgIndex = 0;
    
    // Force l'affichage immédiat
    $("#home").css("background-image", "linear-gradient(rgba(11, 25, 44, 0.6), rgba(11, 25, 44, 0.9)), " + bgImages[0]);
    
    setInterval(function() {
        bgIndex = (bgIndex + 1) % bgImages.length;
        $("#home").css("background-image", "linear-gradient(rgba(11, 25, 44, 0.6), rgba(11, 25, 44, 0.9)), " + bgImages[bgIndex]);
    }, 6000);

    // Parallax scrolling effect
    $(window).scroll(function() {
        let scrollPos = $(this).scrollTop();
        $("#home").css("background-position", "center " + (scrollPos * 0.5) + "px");
    });

    // Modal popup after 10 seconds
    setTimeout(function() {
        $("#promoModal").modal('show');
    }, 10000);

    // Lock overlay after 300px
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

    // Dark mode toggle
    $("#darkModeToggle").click(function() {
        $("body").toggleClass("dark-mode");
        if ($("body").hasClass("dark-mode")) {
            $(this).text("☀️ Light Mode");
        } else {
            $(this).text("🌙 Dark Mode");
        }
    });
});