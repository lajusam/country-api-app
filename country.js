   const form=document.getElementById("countryform");

    form.addEventListener("submit",function(event){
        event.preventDefault();
        fetchcountry();
    })


async function fetchcountry(){
    const name=document.getElementById("name").value.toLowerCase();
 
    try{

        const response= await fetch(`https://restcountries.com/v3.1/name/${name}`)
        if(!response.ok){
            throw new Error("Could not fetch data");
        }

        const data= await response.json();
        console.log(data);
        document.getElementById("population").innerText = data[0].population;
        document.getElementById("region").innerText = data[0].region;
        document.getElementById("continents").innerText = data[0].continents[0];
        document.getElementById("flagimg").src=data[0].flags.png;
        document.getElementById("maplink").href=data[0].maps.googleMaps;
        

    }
    catch(error){
        console.log(error);  
    }
}
