gsap.registerPlugin(ScrollTrigger);

// Hero
gsap.from(".heroOverlayText", {
    scrollTrigger: {
        trigger: "#hero",
        start: "top bottom",
        end: "bottom top",
        scrub: 4,
    },
    yPercent: -100,
});

const tlHero = gsap.timeline({
    scrollTrigger: {
        trigger: ".hero-container",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlHero.from(".hero-logo", {
    opacity: 0,
    y: 50,
    duration: 1,
}, ">-0.2").from(".hero-tagline", {
    opacity: 0,
}, ">-0.3").from(".date-location-container", {
    opacity: 0,
}, ">-0.3").from(".register-button", {
    opacity: 0,
}, ">-0.3");

// Partners
gsap.from("#partnersBorderText", {
    scrollTrigger: {
        trigger: "#partners",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
    },
    xPercent: 20,
});

const tlPartner = gsap.timeline({
    scrollTrigger: {
        trigger: "#partners",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlPartner.from("#partnersHeading", {
    y: -50,
    opacity: 0,
    duration: 1,
}).from(".partner-body", {
    opacity: 0,
    y: 20,
    stagger: 0.1,
}, ">-=0.5");

// About
gsap.from("#aboutBorderText", {
    scrollTrigger: {
        trigger: "#about",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
        ease: "expo.inOut",
    },
    xPercent: -20,
});

const tlAbout = gsap.timeline({
    scrollTrigger: {
        trigger: "#about",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlAbout.from("#aboutTitle", {
    opacity: 0,
    y: 50,
    duration: 1,
}).from("#aboutText", {
    opacity: 0,
    x: 50,
}, ">-0.5");

// Speakers
gsap.from("#speakerBorderText", {
    scrollTrigger: {
        trigger: "#speakers",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
        ease: "expo.inOut",
    },
    yPercent: -10,
});

const tlSpeakers = gsap.timeline({
    scrollTrigger: {
        trigger: "#speakers",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlSpeakers.from("#speakersHeading", {
    y: -50,
    opacity: 0,
    duration: 1,
}).from(".speakers-body", {
    y: -20,
    opacity: 0,
    stagger: 0.1,
});

// Attend
gsap.from("#whoShouldAttendBorderText", {
    scrollTrigger: {
        trigger: "#whoShouldAttend",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
        ease: "expo.inOut",
    },
    xPercent: 20,
});

const tlWhoShouldAttend = gsap.timeline({
    scrollTrigger: {
        trigger: "#whoShouldAttend",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlWhoShouldAttend.from("#whoShouldAttendHeading", {
    opacity: 0,
    y: 50,
}).from("#whoShouldAttendSubHeading", {
    opacity: 0,
    y: 20,
}).from(".whoShouldAttendBody", {
    opacity: 0,
    y: 20,
    stagger: 0.1,
});

// Why Attend
const tlWhyAttend = gsap.timeline({
    scrollTrigger: {
        trigger: "#whyAttendContainer",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlWhyAttend.from("#whyShouldAttendHeading", {
    opacity: 0,
    y: 50,
    duration: 0.7,
}).from("#whoShouldAttendText", {
    opacity: 0,
    y: 20,
}, ">-0.2");

// Reason To Attend
const tlReasonToAttend = gsap.timeline({
    scrollTrigger: {
        trigger: "#reasonToAttendContainer",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlReasonToAttend.from("#reasonToAttendHeading", {
    opacity: 0,
    y: 50,
}).from(".reasonToAttendBody", {
    opacity: 0,
    y: 20,
    stagger: 0.1,
});

// Who Sponsor
// const tlWhoSponsor = gsap.timeline({
//     scrollTrigger: {
//         trigger: "#whoSponsorContainer",
//         start: "top 70%",
//         end: "bottom top",
//         ease: "expo.inOut",
//     },
// });

// tlWhoSponsor.from("#whoSponsorHeading", {
//     opacity: 0,
//     y: 50,
// }).from(".whoSponsorBody", {
//     opacity: 0,
//     y: 20,
//     stagger: 0.1,
// });

// Partners Details
const tlPartnersDetails = gsap.timeline({
    scrollTrigger: {
        trigger: ".partners-details-container",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlPartnersDetails.from("#partnersDetailsHeading", {
    opacity: 0,
    y: 50,
}).from(".partners-detail-body", {
    opacity: 0,
    stagger: 0.1,
});

// Awards
gsap.from("#awardsBorderText", {
    scrollTrigger: {
        trigger: "#awards",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
        ease: "expo.inOut",
    },
    xPercent: 20,
});

// gsap.from("#awardsBg", {
//     scrollTrigger: {
//         trigger: "#awards",
//         start: "top bottom",
//         end: "bottom top",
//         scrub: 2,
//     },
//     yPercent: -20,
// });

const tlAwards = gsap.timeline({
    scrollTrigger: {
        trigger: "#awards",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlAwards.from("#awardsHeading", {
    opacity: 0,
    y: 50,
}).from("#awardSubHeading", {
    opacity: 0,
    y: 50,
}).from(".awardsBody1", {
    opacity: 0,
    y: 20,
    stagger: 0.1,
});

const tlAwards2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#individualCategories",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlAwards2.from("#awardSubHeading2", {
    opacity: 0,
    y: 50,
}).from(".awardsBody2", {
    opacity: 0,
    y: 20,
    stagger: 0.1,
});

// Pricing
gsap.from("#pricingBorderText", {
    scrollTrigger: {
        trigger: "#pricing",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
    },
    yPercent: 20,
});

const tlPricing = gsap.timeline({
    scrollTrigger: {
        trigger: "#pricing",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlPricing.from("#pricingHeading", {
    opacity: 0,
    y: 50,
}).to(".pricingBody", {
    opacity: 1,
    y: 0,
    stagger: 0.1,
});

// Venue
const tlVenue = gsap.timeline({
    scrollTrigger: {
        trigger: "#venue",
        start: "top 70%",
        end: "bottom top",
        ease: "expo.inOut",
    },
});

tlVenue.from("#venueHeading", {
    opacity: 0,
    y: 50,
}).from("#venueMap", {
    opacity: 0,
    x: -20,
    duration: 0.5,
}).from("#venueDetails", {
    opacity: 0,
    x: 20,
}, ">-=0.5");