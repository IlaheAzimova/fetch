const cards = document.getElementById('cards')
fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => {
        data.map(item => {
            cards.innerHTML += `
            <div class="card text-white bg-[#000] py-2 w-[90%] mx-auto rounded-2xl" style="box-shadow: 0 0 20px #000;">
            <div class="text w-[90%] mx-auto flex flex-col gap-3">
                <div>
                    <span class="font-[600]">Name:</span>
                    <span>${item.name}</span>
                </div>
                <div>
                    <span class="font-[600]">Username:</span>
                    <span>${item.username}</span>
                </div>
                <div>
                    <span class="font-[600]">Email:</span>
                    <span>${item.email}</span>
                </div>
                <div >
                    <span class="font-[600]">Address:</span>
                    <span>${item.address.street},${item.address.suite},<br>${item.address.city},${item.address.zipcode}<br>${item.address.geo.lat},${item.address.geo.lng}</span>
                </div>
                <div>
                    <span class="font-[600]">Phone:</span>
                    <span>${item.phone}</span>
                </div>
                <div >
                    <span class="font-[600]">Website:</span>
                    <span>${item.website}</span>
                </div>
                <div>
                    <span class="font-[600]">Company:</span>
                    <span>${item.company.name},<br>${item.company.catchPhrase},<br>${item.company.bs}</span>
                </div>


            </div>

        </div>

            `

        })
    })