// "use strict";

//         let liked = false;
//         let like=document.querySelector("#heart");
//         function addLike() {
//             if(!liked){
//               like.src='heart-circle-minus-solid-full.svg';
//               liked = true  
//             }
//             else{
//               like.src='heart-circle-plus-solid-full.svg';
//               liked = !liked  
//             }
//         }

        const heart = document.getElementById("heart");

heart.addEventListener("click", () => {
  heart.src = heart.src.includes("heart.png")
    ? "heart-minus.png"
    : "heart.png";
});
        

            // <!-- <script> -->
        // let liked = false;
        // let like=document.querySelector("#heart");
        // function addLike() {
        //     if(!liked){
        //       like.src='heart-circle-minus-solid-full.svg';
        //       liked = true  
        //     }
        //     else{
        //       like.src='heart-circle-plus-solid-full.svg';
        //       liked = !liked  
        //     }
        // }
    // <!-- // </script> -->