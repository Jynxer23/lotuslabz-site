/* Lotus Labz: click-to-play OZL8 and Event Horizon video. The still swaps for the video inside the same 16:9 frame. No autoplay. */
(function(){
  var stage=document.getElementById("ozl8Stage");
  if(!stage)return;
  var video=document.getElementById("ozl8Video"),btn=document.getElementById("ozl8Play");
  if(!video||!btn)return;
  btn.addEventListener("click",function(){
    stage.classList.add("is-playing");
    var p=video.play();
    if(p&&typeof p.catch==="function"){p.catch(function(){});}
    try{video.focus({preventScroll:true});}catch(e){video.focus();}
  });
})();
