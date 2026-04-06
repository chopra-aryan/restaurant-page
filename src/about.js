export function displayAbout(){
    const content = document.getElementById('content');
    content.innerText = "";

    const h1Tag = document.createElement('h1');
    h1Tag.innerText = "About us";
    content.appendChild(h1Tag);

    const pTag = document.createElement('p');
    pTag.innerText = 'This is again one of those paragraphs which i have no idea what to write about therefore just writing whatever clicks to the mind at the moment for the sake of getting this done and hopefully get a little better at touch typing than ususal.';

    content.append(pTag);


}