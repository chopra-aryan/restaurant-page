export function displayMenu(){

    const content = document.getElementById('content');
    content.innerText = '';

    const h1Tag = document.createElement('h1');
    h1Tag.innerText = "Today's specials:";
    content.appendChild(h1Tag);

    const menuItems = ['Butter Chicken', 'Garlic 101', "Yam's supermacy", 'Health in a bowl', 'Yogurt runway', '24 hour lamb'];

    const ulTag = document.createElement('ul');

    menuItems.forEach((item) => {
        const liTag = document.createElement('li');
        liTag.innerText = item;
        ulTag.appendChild(liTag);
    });

    content.appendChild(ulTag);
    

}