"use strict";

// Function used to create x number of elements that will continuously fall down the page
function createRandomFallingElements(images, count, maxAnimationDelay, animationDuration, imageSize = 0, isRotating=true, isReversed=false, randomImage=true) {

    // Save each element into an array
    let elements = [];
    for (let i = 0; i < count; i++) {
        // Create an element
        let element = document.createElement('img');
        // Give it a random left and animationDelay value and set a duration
        element.style.left = `${Math.random() * 92}%`;
        element.style.animationDelay = `${Math.random() * maxAnimationDelay}s`;
        element.style.animationDuration = `${animationDuration}s`; 
        element.style.animationIterationCount = "infinite";
        if (isReversed) {
            element.style.top = "110%";
            element.style.animationName = "rise";
            element.style.animationTimingFunction = "ease-in";
        } else {
            element.style.top = "-10%"
            element.style.animationName = "fall";
            element.style.animationTimingFunction = "ease-out";
        }
        // Give element random rotation
        if (isRotating) {
            element.style.rotate = `${Math.random() * 360}deg`;
        }
        // Give element appropriate class
        element.classList.add("falling-element");

        // Change size if we pass a value
        if (imageSize != 0 ) {
            element.style.width = `${imageSize}px`;
            element.style.height = "auto";
        }

        // Give the element a random image
        if (randomImage) {
            element.setAttribute("src", images[Math.floor(Math.random() * images.length)])
        } else {
            element.setAttribute("src", images)
        }
    
        elements.push(element);

        // MOve element to a random x pos abd rotation
        element.addEventListener("animationiteration", function (evnt){ 
            evnt.target.style.left = `${Math.random() * 110}%`;
            if (isRotating) {
                evnt.target.style.rotate = `${Math.random() * 360}deg`;
            }
            // element.style.animationDelay = "0s";
        });
    
    }
    // Append all the elements to the page
    document.body.append(...elements);

}
// For fall
// const images = ["./images/fallingImages/leaf1.svg", "./images/fallingImages/leaf2.svg", "./images/fallingImages/leaf3.svg"];
// createRandomFallingElements(images, 15, 12, 12, 40);
// const images2 = ["./images/fallingImages/fall-jack.svg"];
// createRandomFallingElements(images2, 5, 12, 12, 0, false, false, false);
// fall with pumpkins
// createRandomFallingElements(images, 20, 8, 8, 40);

// For balloon fiesta
// const images = ["./images/fallingImages/hot-air-balloon-1.svg", "./images/fallingImages/hot-air-balloon-2.svg", "./images/fallingImages/hot-air-balloon-3.svg"];
// createRandomFallingElements(images, 15, 20, 20, 74, false, true);

// For halloween
// const images = ["./images/fallingImages/hallo-bat.svg", "./images/fallingImages/hallo-ghost.svg", "./images/fallingImages/hallo-hat.svg", "./images/fallingImages/hallo-pumpkin.svg", "./images/fallingImages/hallo-skull.svg"];
// createRandomFallingElements(images, 25, 15, 15, 45, false, false);

// Para El Dia de los Muertos
// const images_skulls = ["./images/fallingImages/dia-de-los-muertos-skull1.svg", "./images/fallingImages/dia-de-los-muertos-skull2.svg", "./images/fallingImages/dia-de-los-muertos-skull3.svg", "./images/fallingImages/dia-de-los-muertos-skull4.svg", "./images/fallingImages/dia-de-los-muertos-skull5.svg"];
// createRandomFallingElements(images_skulls, 15, 15, 15, 40, false);
// createRandomFallingElements(["./images/fallingImages/dia-de-los-muertos-cespasuchil.svg"], 8, 15, 15, 40, false);


// For Thanksgiving
// const images = ["./images/fallingImages/thanksgiving-cornucopia.svg", "./images/fallingImages/thanksgiving-pie.svg", "./images/fallingImages/thanksgiving-turkey.svg"]
// createRandomFallingElements(images, 15, 15, 15, 70, false);


// For Christmas
// const images = ["./images/fallingImages/christmas-candycane.svg"];
const images = ["./images/fallingImages/christmas-hat.svg", "./images/fallingImages/christmas-candycane.svg", "./images/fallingImages/christmas-gift.svg"];
createRandomFallingElements(images, 15, 15, 15, 50, false);



// Function used to move image from side-to-side
function moveImageSideToSide(img, animationDuration, imageSize=0) {
    const element = document.createElement("img");
    element.setAttribute("src", `./images/fallingImages/${img}`);
    element.classList.add("side-to-side-element");
    element.style.top = `${Math.random() * 90}%`;
    element.dataset.direction = "left";

    if (imageSize !== 0) {
        element.style.height = `${imageSize}px`;
        element.style.width = "auto";

    }
    // Start animation left-right
    element.style.animationName = "left-to-right";
    element.style.animationDuration = `${animationDuration}s`; 
    element.style.animationTimingFunction = "linear";
    element.style.animationIterationCount = "infinite";
    
    element.addEventListener("animationiteration", (evnt) => {
        // console.log("test");
        evnt.currentTarget.style.top = `${Math.random() * 90}%`;
        // console.log(evnt.currentTarget.style.animation);
        if (evnt.currentTarget.dataset.direction == "left") {
            evnt.currentTarget.style.animationName = `right-to-left`
            evnt.currentTarget.dataset.direction = "right";
            evnt.currentTarget.style.rotate = "y 180deg";
        } else {
            evnt.currentTarget.style.animationName = `left-to-right`;
            evnt.currentTarget.dataset.direction = "left";
            evnt.currentTarget.style.rotate = "";
        }

    });

    document.body.appendChild(element);
}

moveImageSideToSide("jerome-zoller-santa-sleigh-ride.gif", 10, 200);