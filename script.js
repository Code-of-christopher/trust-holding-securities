/*=====================================================
  Trust Holding Securities
  script.js
======================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
      ELEMENTS
    ====================================*/

    const navbar = document.querySelector(".navbar");
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const progressBar = document.getElementById("progress-bar");
    const topBtn = document.getElementById("topBtn");

    const revealElements = document.querySelectorAll(".reveal");
    const counters = document.querySelectorAll(".counter");
    const links = document.querySelectorAll(".nav-links a");

    /*====================================
      MOBILE MENU
    ====================================*/

    hamburger.addEventListener("click", () => {

        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");

    });

    links.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            hamburger.classList.remove("active");

        });

    });

    /*====================================
      STICKY NAVBAR
    ====================================*/

    function navbarScroll(){

        if(window.scrollY > 40){

            navbar.classList.add("scrolled");

        }else{

            navbar.classList.remove("scrolled");

        }

    }

    navbarScroll();

    /*====================================
      SCROLL PROGRESS BAR
    ====================================*/

    function scrollProgress(){

        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress = (scrollTop / scrollHeight) * 100;

        progressBar.style.width = progress + "%";

    }

    /*====================================
      BACK TO TOP BUTTON
    ====================================*/

    function topButton(){

        if(window.scrollY > 500){

            topBtn.style.display = "block";

        }else{

            topBtn.style.display = "none";

        }

    }

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

    /*====================================
      SCROLL EVENTS
    ====================================*/

    window.addEventListener("scroll", () => {

        navbarScroll();

        scrollProgress();

        topButton();

    });

    /*====================================
      FADE-IN ANIMATION
    ====================================*/

    const revealObserver = new IntersectionObserver(

        (entries)=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("active");

                }

            });

        },

        {

            threshold:0.15

        }

    );

    revealElements.forEach(item=>{

        revealObserver.observe(item);

    });

    /*====================================
      ANIMATED COUNTERS
    ====================================*/

    const counterObserver = new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    animateCounter(entry.target);

                    counterObserver.unobserve(entry.target);

                }

            });

        },

        {

            threshold:.6

        }

    );

    counters.forEach(counter=>{

        counterObserver.observe(counter);

    });

    function animateCounter(counter){

        const target = Number(counter.dataset.target);

        const duration = 1800;

        const start = performance.now();

        function update(now){

            const progress = Math.min((now-start)/duration,1);

            const value = Math.floor(progress*target);

            counter.textContent = value.toLocaleString();

            if(progress<1){

                requestAnimationFrame(update);

            }else{

                counter.textContent = target.toLocaleString();

            }

        }

        requestAnimationFrame(update);

    }

    /*====================================
      ACTIVE NAVIGATION LINK
    ====================================*/

    const sections = document.querySelectorAll("section");

    function activeNav(){

        let current = "";

        sections.forEach(section=>{

            const sectionTop = section.offsetTop - 120;

            if(window.scrollY >= sectionTop){

                current = section.getAttribute("id");

            }

        });

        links.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#" + current){

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", activeNav);

    activeNav();

    /*====================================
      SMOOTH SCROLL
    ====================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            const target = document.querySelector(this.getAttribute("href"));

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

    /*====================================
      PARALLAX HERO (SUBTLE)
    ====================================*/

    const hero = document.querySelector(".hero");

    window.addEventListener("scroll",()=>{

        const offset = window.pageYOffset;

        hero.style.backgroundPositionY = offset * 0.45 + "px";

    });

    /*====================================
      PRELOADING OPTIMIZATION
    ====================================*/

    window.addEventListener("load",()=>{

        document.body.classList.add("loaded");

    });

});