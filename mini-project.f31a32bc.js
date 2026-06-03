let t="http://localhost:3000";async function e(){try{let e=await fetch(`${t}/posts`);if(!e.ok)throw Error("Не вдалося отримати пости");return await e.json()}catch(t){console.error(t)}}async function o(e,o){try{let n=await fetch(`${t}/posts`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:e,content:o})});if(!n.ok)throw Error("Не вдалося створити пост");return await n.json()}catch(t){console.error(t)}}async function n(e,o,n){try{let a=await fetch(`${t}/posts/${e}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:o,content:n})});if(!a.ok)throw Error("Не вдалося оновити пост");return await a.json()}catch(t){console.error(t)}}async function a(e){try{if(!(await fetch(`${t}/posts/${e}`,{method:"DELETE"})).ok)throw Error("Не вдалося видалити пост")}catch(t){console.error(t)}}async function r(e,o){try{let n=await fetch(`${t}/comments`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({postId:e,text:o})});if(!n.ok)throw Error("Не вдалося додати коментар");return await n.json()}catch(t){console.error(t)}}async function u(e){let o=document.getElementById("postsContainer");o.innerHTML="";let n=await fetch(`${t}/comments`),a=await n.json();e.forEach(t=>{let e=a.filter(e=>e.postId===t.id).map(t=>`<li>${t.text}</li>`).join("");o.innerHTML+=`
            <div class="post">

                <h2>${t.title}</h2>

                <p>${t.content}</p>

                <button class="editPostButton" data-id="${t.id}">
                    \u{420}\u{435}\u{434}\u{430}\u{433}\u{443}\u{432}\u{430}\u{442}\u{438}
                </button>

                <button class="deletePostButton" data-id="${t.id}">
                    \u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}
                </button>

                <div class="commentsContainer">

                    <h3>\u{41A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}\u{456}:</h3>

                    <ul>
                        ${e}
                    </ul>

                    <form class="createCommentForm" data-id="${t.id}">

                        <input
                            type="text"
                            class="commentInput"
                            placeholder="\u{41D}\u{43E}\u{432}\u{438}\u{439} \u{43A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}"
                            required
                        >

                        <button type="submit">
                            \u{414}\u{43E}\u{434}\u{430}\u{442}\u{438} \u{43A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}
                        </button>

                    </form>

                </div>

            </div>
        `})}document.getElementById("createPostForm").addEventListener("submit",async t=>{t.preventDefault();let n=document.getElementById("titleInput"),a=document.getElementById("contentInput");await o(n.value,a.value),n.value="",a.value="",u(await e())}),document.addEventListener("click",async t=>{if(t.target.classList.contains("deletePostButton")){let o=t.target.dataset.id;await a(o),u(await e())}if(t.target.classList.contains("editPostButton")){let o=t.target.dataset.id,a=prompt("Новий заголовок"),r=prompt("Новий текст");if(!a||!r)return;await n(o,a,r),u(await e())}}),document.addEventListener("submit",async t=>{if(t.target.classList.contains("createCommentForm")){t.preventDefault();let o=t.target.dataset.id,n=t.target.querySelector(".commentInput");await r(o,n.value),n.value="",u(await e())}}),async function(){u(await e())}();
//# sourceMappingURL=mini-project.f31a32bc.js.map
