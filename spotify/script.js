console.log("Welcome to Spotify");

//Initialise the Variables
let songindex=0;
let audioElement=new Audio('song.mp3');
let masterPlay=document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');
let songs=[
    {songName:"Wolves", filepath:"song.mp3", coverpath:"covers/1.jpg"},
    {songName:"Wolves", filepath:"song.mp3", coverpath:"covers/1.jpg"},
    {songName:"Wolves", filepath:"song.mp3", coverpath:"covers/1.jpg"},
    {songName:"Wolves", filepath:"song.mp3", coverpath:"covers/1.jpg"}
]

//audioElement.play();

//handle play/pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');

    }

})
audioElement.addEventListener('timeupdate',()=>{
    console.log('timeupdate');
    //update Seekbar  
    let progress=(audioElement.currentTime/audioElement.duration)*100;
    console.log(progress);
    myProgressBar.value=progress;
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime=(myProgressBar.value*audioElement.duration)/100;

})
