
for(var i=0; i<document.querySelectorAll(".drum").length; i++)
        document.querySelectorAll(".drum")[i].addEventListener("click",
        function ()
        {
                makeSound(this.innerHTML);
        }
);
document.addEventListener("keydown",
        function (event)
        {
                makeSound(event.key);
        }
);
function makeSound(key)
{
        var aud;
        switch(key)
        {
                case "w":
                        aud=new Audio("sounds/tom-1.mp3");
                        break;
                case "a":
                        aud=new Audio("sounds/tom-2.mp3");
                        break;
                case "s":
                        aud=new Audio("sounds/tom-3.mp3");
                        break;
                case "d":
                        aud=new Audio("sounds/tom-4.mp3");
                        break;
                case "j":
                        aud=new Audio("sounds/snare.mp3");
                        break;
                case "k":
                        aud=new Audio("sounds/crash.mp3");
                        break;
                case "l":
                        aud=new Audio("sounds/kick-bass.mp3");
                        break;
                default:
                        //do nothing
        }
        aud.play();
        buttonAnimation(key);
}
function buttonAnimation(currentKey)
{
        var button=document.querySelector("."+currentKey);
        button.classList.add("pressed");
        setTimeout(
                function()
                {
                        button.classList.remove("pressed");
                }, 100
        );
}