// const result = document.getElementById("result");
// const loading = document.getElementById("loading");
// const singleBtn = document.getElementById("singleBtn");
// const allBtn = document.getElementById("allBtn");
//
// function showLoading(){
//     loading.style.display = "block";
// }
//
// function hideLoading(){
//     loading.style.display = "none";
// }
//
// singleBtn.addEventListener("click", () => {
//     const id = document.getElementById("postId").value;
//     if(!id) return;
//
//     result.innerHTML="";
//     showLoading();
//
//     fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
//         .then(res=>{
//             if(!res.ok) throw new Error("Not found");
//             return res.json();
//         })
//         .then(data=>{
//             result.innerHTML=`
//       <div class="card">
//         <h3>${data.title}</h3>
//         <p>${data.body}</p>
//       </div>
//     `;
//         })
//         .catch(()=>{
//             result.innerHTML="<p>პოსტი ვერ მოიძებნა</p>";
//         })
//         .finally(()=>{
//             hideLoading();
//         });
// });
//
// allBtn.addEventListener("click", () => {
//     result.innerHTML="";
//     showLoading();
//
//     fetch("https://jsonplaceholder.typicode.com/posts")
//         .then(res=>res.json())
//         .then(data=>{
//             result.innerHTML='<div class="grid"></div>';
//             const grid=document.querySelector(".grid");
//
//             data.forEach(post=>{
//                 const card=document.createElement("div");
//                 card.className="card";
//                 card.innerHTML=`
//         <h4>${post.title}</h4>
//         <p>${post.body}</p>
//       `;
//                 grid.appendChild(card);
//             });
//         })
//         .finally(()=>{
//             hideLoading();
//         });
// });






const container = document.getElementById("characters");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");

function showLoading(){
    loading.style.display = "block";
}

function hideLoading(){
    loading.style.display = "none";
}

function fetchCharacters(url){
    showLoading();
    container.innerHTML="";

    fetch(url)
        .then(res=>{
            if(!res.ok) throw new Error("Not found");
            return res.json();
        })
        .then(data=>{
            data.results.forEach(character=>{
                const card = document.createElement("div");
                card.className="card";

                let statusClass="";
                if(character.status === "Alive"){
                    statusClass="alive";
                } else if(character.status === "Dead"){
                    statusClass="dead";
                }

                card.innerHTML=`
        <img src="${character.image}" alt="${character.name}">
        <h3 class="${statusClass}">${character.name}</h3>
        <p>Status: ${character.status}</p>
        <p>Species: ${character.species}</p>
      `;

                container.appendChild(card);
            });
        })
        .catch(()=>{
            container.innerHTML="<p>პერსონაჟი ვერ მოიძებნა</p>";
        })
        .finally(()=>{
            hideLoading();
        });
}


window.addEventListener("DOMContentLoaded", () => {
    fetchCharacters("https://rickandmortyapi.com/api/character");
});


searchInput.addEventListener("input", () => {
    const value = searchInput.value.trim();

    if(value === ""){
        fetchCharacters("https://rickandmortyapi.com/api/character");
    } else {
        fetchCharacters(`https://rickandmortyapi.com/api/character/?name=${value}`);
    }
});