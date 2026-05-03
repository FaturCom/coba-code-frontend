document.getElementById("root").addEventListener("click", async() => {
    const response = await fetch("https://coba-code.vercel.app/");
    const data = await response.json();
    document.getElementById("result").textContent = data.status;
});

document.getElementById("btnSubmit").addEventListener("click", async() => {
    const name = document.getElementById("nameInput").value.trim();
    console.log("Name:", name);
    try{
      const response = await fetch("https://coba-code.vercel.app/api/hello", {
          method: "POST",
          headers: {
              "Content-Type": "application/json"
          },
          body: JSON.stringify({ name })
      });
      if(!response.ok){
          throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      document.getElementById("result").textContent = data.status;
    }catch(error){
      console.error("Error:", error);
      document.getElementById("result").textContent = "Terjadi kesalahan saat mengirim data.";
    }
});