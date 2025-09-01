const images=["https://imgs.search.brave.com/x8Ps7ucnVfpza0eYnRTh7zzJ56124iewpFQRnS-uiuU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/d3dlLmNvbS9mL3N0/eWxlcy93d2VfMTZf/OV9zL3B1YmxpYy8y/MDI1LzA4LzIwMjUw/ODEyX05YVF9NYXRj/aF9Zb3NoaWtpQnJp/Z2dzXzE2eDlfVG9u/aWdodC5qcGc",
    "https://imgs.search.brave.com/bzyXGpAuSwDOfU_nMzcW2KGsLw4qJ1ZfuGGJgvUMPL4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/d3dlLmNvbS9mLzIw/MjUvMDgvQ1MtMDQ0/OTc1X1NEX0NlbmFf/MTkyMHgxMDgwLmpw/Zw",
    "https://imgs.search.brave.com/SRJcXYA7CdJvae-IW3kW6KNH-qlvrSVuCiko47JjkH4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/d3dlLmNvbS9mLzIw/MjUvMDgvQ1MtMDQ0/OTc1X1JBV19DZW5h/XzE5MjB4MTA4MC5q/cGc",
"https://imgs.search.brave.com/130disoQBHA8vIL9MhImyE4fTtFG2uuxzAyR_EzWtWY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/d3dlLmNvbS9mLzIw/MjUvMDgvNTZhZDhi/Y2EyMDZkYzU4Mjhj/NzA4YzY1Nzg4ODI5/NzUuanBn"
];

const main=document.getElementById("main-image")
const thumbDiv=document.getElementById("thumbnails")

const imgElement=document.createElement("img")

imgElement.src=images[0];

main.appendChild(imgElement);

images.forEach(function(url){

    const thumb=document.createElement("img")
    thumb.src=url;
    thumb.width=100;
    
    thumbDiv.appendChild(thumb);
    
    thumb.addEventListener("click",function(){
        imgElement.src=url;

  document.querySelectorAll("#thumbnails img")
  .forEach(img => {
            img.style.border = "none";
        });

         thumb.style.border = "2px solid blue";

    })
});