const API_URL = "https://jsonplaceholder.typicode.com/posts";

async function dapatkanData() {
    const senarai = document.getElementById("senaraiProduk");
      const status = document.getElementById("status");

    senarai.innerHTML = "";
    status.className = "";
    status.innerHTML = "Sedang mendapatkan data...";

     try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Gagal mendapatkan data daripada API");
        }

        const data = await response .json();

console.log("Struktur data API:", data);

    status.className = "berjaya";
    status.innerHTML = "Data berjaya diperoleh!";

    data.forEach(posts => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h2>ID: ${posts.id}</h2>
                <h3>${posts.title}</h3>
                <p>${posts.body}</p>
            `;

  senarai.appendChild(card);
        });

    } catch (error) {
        console.error("Ralat:", error);

        status.className = "error";
        status.innerHTML = "Gagal mendapatkan data. Sila cuba lagi.";
    }
}