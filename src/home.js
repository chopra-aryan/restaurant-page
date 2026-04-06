
export function displayHome(){
    const content = document.getElementById('content');
    content.innerHTML = '';

    const h1Tag = document.createElement('h1');
    h1Tag.innerText = 'Welcome to the AC Kitchen';
    
    content.append(h1Tag);

    const pTag = document.createElement('p');
    pTag.innerText = 'Just some facts about AC kitchen, not giving much thoughts ust need to add some text to make it look like something is there, as apparently lorem impsum shortcut is not working in js. you know what i meant, you might have been there yourself but yeah, just wanted to add a paragraph.';
    content.append(pTag);
}

