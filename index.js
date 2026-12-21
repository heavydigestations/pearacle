const imgEl = document.getElementById('random-image');
const btn = document.getElementById('btn');

const srcArray = ['img/artdinner1.png' , 'img/avocado1.png' , 'img/bag1.png' , 'img/beer1.png' , 'img/brass1.png' , 'img/bugs1.png' , 'img/carton1.png' , 'img/cartoon1.png' , 'img/charms1.png' , 'img/dried1.png' , 'img/fabric1.png' , 'img/garland1.png' , 'img/giorgio1.png' , 'img/girlstill1.png' , 'img/glass1.png' , 'img/glitter1.png' , 'img/grocer1.png' , 'img/hammock1.png' , 'img/home1.png' , 'img/howtoeat1.png' , 'img/hungry1.png' , 'img/king1.png' , 'img/knife1.png' , 'img/kraut1.png' , 'img/labels1.png' , 'img/manuscript1.png' , 'img/masterchef1.png' , 'img/matt1.png' , 'img/meme1.png' , 'img/mpeople1.png' , 'img/mug1.png' , 'img/organic1.png' , 'img/patisserie1.png' , 'img/peach1.png' , 'img/pearcake1.png' , 'img/peardrop1.png' , 'img/pearsugar1.png' , 'img/pen1.png' , 'img/plastic1.png' , 'img/poached1.png' , 'img/prepare1.png' , 'img/puzzle1.png' , 'img/render1.png' , 'img/saltpepper1.png' , 'img/samosa1.png' , 'img/set1.png' , 'img/sliced1.png' , 'img/soap1.png' , 'img/stamp1.png' , 'img/stilllife1.png' , 'img/sugar1.png' , 'img/tarttatin1.png' , 'img/tea1.png' , 'img/tshirt.png' , 'img/umrah1.png' , 'img/wood1.png'];

btn.addEventListener('click' , () => {
   randomImage();
});

let index;

randomImage();
function randomImage() {
    const randomIndex = Math.floor(Math.random()*srcArray.length);

    if (randomIndex !== index) {

            imgEl.src = srcArray[randomIndex];

    index = randomIndex;

    } else {
        randomImage();
    }


}