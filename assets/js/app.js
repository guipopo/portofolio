async function getCatBreeds() {
    try{
        let result = await fetch('https://catfact.ninja/breeds');
        let resultjson = await result.json();
        let breeds = resultjson.data;
        let breedDOM = document.getElementById("breeds");
        let para = document.createElement("p")
        let text = document.createTextNode("Voici la liste des races de chats");
        para.appendChild(text);
        breedDOM.appendChild(para);
        let list = document.createElement("ul");
        for(let i = 0; i < breeds.lenght; i++) {
            let breed = document.createElement("li");
            let breedName = document.createtextNode(breeds[i].breed +":"+ breeds[i].country);
        breed.appendChild(breedName);
        list.appendChild(breed);
        }
breedDOM.appendChild(list);
    }catch(e){
        console.log(e);
    }
}
getCatBreeds();