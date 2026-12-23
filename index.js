const imgEl = document.getElementById('random-image');
const btn = document.getElementById('btn');

const srcArray = ['artdinner1.png' , 'avocado1.png' , 'bag1.png' , 'beer1.png' , 'brass1.png' , 'bugs1.png' , 'carton1.png' , 'cartoon1.png' , 'charms1.png' , 'dried1.png' , 'fabric1.png' , 'garland1.png' , 'giorgio1.png' , 'girlstill1.png' , 'glass1.png' , 'glitter1.png' , 'grocer1.png' , 'hammock1.png' , 'home1.png' , 'howtoeat1.png' , 'hungry1.png' , 'king1.png' , 'knife1.png' , 'kraut1.png' , 'labels1.png' , 'manuscript1.png' , 'masterchef1.png' , 'matt1.png' , 'meme1.png' , 'mpeople1.png' , 'mug1.png' , 'organic1.png' , 'patisserie1.png' , 'peach1.png' , 'pearcake1.png' , 'peardrop1.png' , 'pearsugar1.png' , 'pen1.png' , 'plastic1.png' , 'poached1.png' , 'prepare1.png' , 'puzzle1.png' , 'render1.png' , 'saltpepper1.png' , 'samosa1.png' , 'set1.png' , 'sliced1.png' , 'soap1.png' , 'stamp1.png' , 'stilllife1.png' , 'sugar1.png' , 'tarttatin1.png' , 'tea1.png' , 'tshirt.png' , 'umrah1.png' , 'wood1.png'];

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
