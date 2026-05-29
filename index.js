let posts = []

const container = document.querySelector(".blogs")



async function getPosts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "GET"
    })
    const data = await res.json()
    generatePostCards(data)
}

getPosts()


function generatePostCards(arr) {

    container.innerHTML = ""

    arr.forEach((post) => {
        const link = document.createElement('a')
        link.href = `post.html/${post.id}`
        link.classList.add("blog")

        // Creating title
        const title = document.createElement('h3')
        title.textContent = post.title

        link.appendChild(title)

        //creating body
        const desc = document.createElement('p')
        desc.textContent = post.body
        desc.classList.add("truncate-multiline")

        link.appendChild(desc)

        container.appendChild(link)
    })
}

