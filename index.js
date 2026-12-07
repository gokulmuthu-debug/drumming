
for(var i=0; i<document.querySelectorAll(".drum").length; i++)
        document.querySelectorAll(".drum")[i].addEventListener("click",
        function ()
        {
                const originalColor=this.style.color;
                this.style.color="white";
                var aud;
                var bc=this.innerHTML
                if(bc=="w") aud=new Audio("./sounds/tom-1.mp3");
                if(bc=="a") aud=new Audio("sounds/tom-2.mp3");
                if(bc=="s") aud=new Audio("sounds/tom-3.mp3");
                if(bc=="d") aud=new Audio("sounds/tom-4.mp3");
                if(bc=="j") aud=new Audio("sounds/snare.mp3");
                if(bc=="k") aud=new Audio("sounds/crash.mp3");
                if(bc=="l") aud=new Audio("sounds/kick-bass.mp3");
                aud.play();
                setTimeout(()=>{this.style.color=originalColor;}, 200);
        }
);
document.addEventListener("keydown",
        function (event)
        {
                const btn=Array.from(document.querySelectorAll("button")).find(btn=>btn.innerHTML.trim()===event.key);
                const originalColor=btn.style.color;
                btn.style.color="white";
                var aud;
                switch(event.key)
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
                setTimeout(()=>{btn.style.color=originalColor;}, 200);
        }
);