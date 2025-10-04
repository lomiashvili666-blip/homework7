
/*
async function errorRetry(url, retries = 5) {
    let count = 0
    while (count < retries) {
        try {
            let res = await fetch(url)
            if (!res.ok) throw new Error("bad response")
            return await res.json()
        } catch (e) {
            count++
            console.log("try:", count, "error:", e.message)
            if (count === retries) throw e
        }
    }
}

errorRetry("https://jsonplaceholde.typicode.com")
    .then(data => console.log("taken data:", data))
    .catch(err => console.error("final error:", err.message))

    */




/*

async function getFirst() {
    try {
        let result = await Promise.any([
            fetch("https://dummyjson.com/users").then(r => r.json()),
            fetch("https://jsonplaceholder.typicode.com/users").then(r => r.json())
        ])
        console.log(result)
    } catch (e) {
        console.log("all requests failed")
    }
}
getFirst()
*/



/*
async function getExpensiveProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products")
        const data = await response.json()

        const expensive = data.products.filter(products => products.price > 10)

        expensive.forEach(p => {
            console.log(`Product:${p.title}, price: ${p.price} `)
        })

    } catch (error) {
        console.log("failed to get information", error)
    }

}
getExpensiveProducts()
*/


/*
async function getWebDevs() {
    try {
        const response = await fetch("https://dummyjson.com/users")
        const data = await response.json()

        const webDevs = data.users.filter(user => user.company.title === "Web Developer")
        webDevs.forEach(user => {
            console.log(`
                name: ${user.firstName} ${user.lastName} 
                City: ${user.address.city}
                Email: ${user.email}
                Phone: ${user.phone}
                `)
        })

    } catch (error) {
        console.error("could not get user information:", error)
    }

}
getWebDevs()

*/


// city ზე იმენა ყოვლეჯერზე undifined და ალბათ პროსტა არ არი data ში
// უი გამოვასწორე :)


async function getAllData() {
    const urls = [
        "https://dummyjson.com/recipes",
        "https://dummyjson.com/comments",
        "https://dummyjson.com/todos",
        "https://dummyjson.com/quotes"
    ]
    const res = await Promise.all(urls.map(u => fetch(u).then(r => r.json())))
    console.log(res)
}
getAllData()

// მაგრა გამიჭირდა ეს დავალება გპტ დავიხმარე და ჩანაწერსაც გადავხედე თასვიდან