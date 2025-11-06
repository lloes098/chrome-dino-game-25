document.addEventListener("DOMContentLoaded", function() {
    var canvas = document.getElementById("canvas");
    var ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth - 100;
    canvas.height = window.innerHeight - 100; 

    var groundY = 200; 

    var dino = {
        x : 10, 
        y : groundY, 
        width : 30, 
        height : 30, 
        vy: 0,
        draw(){
            ctx.fillStyle = "green";
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.drawImage(img1, this.x, this.y, this.width, this.height);
        }
    }

    var img1 = new Image();
    img1.src = "dino.png"; 

    var img2 = new Image();
    img2.src = "cactus.png"; 

    class Cactus {
        constructor(){
            this.x = 500;
            this.y = groundY; 
            this.width = 50; 
            this.height = 50; 
        }
        draw(){
            ctx.drawImage(img2, this.x, this.y, this.width, this.height);
        }
    }

    var cactus = new Cactus();

    var timer = 0; 
    var cactus여러개 = [];
    var animation; 
    var 게임시작됨 = false;

    // Physics params (tune jump height here)
    var gravity = 0.6;      // larger -> faster fall
    var jumpPower = -9;     // more negative -> higher jump

    function 게임시작(){
        if (게임시작됨) return;
        
        게임시작됨 = true;
        var startButton = document.getElementById("startButton");
        startButton.style.display = "none";
        
        // 게임 초기화
        timer = 0;
        cactus여러개 = [];
        dino.x = 10;
        dino.y = groundY;
        dino.vy = 0;
        
        프레임마다실행할거();
    }

    function 프레임마다실행할거(){
        if (!게임시작됨) return;
        
        animation = requestAnimationFrame(프레임마다실행할거); 
        timer++; 

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (timer % 200 == 0){
            var cactus = new Cactus();
            cactus여러개.push(cactus); 
        }

        cactus여러개.forEach((a, i, o)=>{
            if (a.x < 0){
                o.splice(i, 1)
            }
            a.x--; 
            if (충돌하냐(dino, a)){
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                cancelAnimationFrame(animation);
                게임종료();
            }
            a.draw();
        })

        // Apply gravity and velocity to dino
        dino.vy += gravity;
        dino.y += dino.vy;
        // Keep on the ground
        if (dino.y > groundY){
            dino.y = groundY;
            dino.vy = 0;
        }

        dino.draw(); 
    }

    function 게임종료(){
        게임시작됨 = false;
        var startButton = document.getElementById("startButton");
        startButton.style.display = "block";
        startButton.textContent = "Game Over - Click to Restart";
    }

    // 충돌 확인 (AABB overlap)
    function 충돌하냐(d, c){
        var overlapX = d.x < c.x + c.width && d.x + d.width > c.x;
        var overlapY = d.y < c.y + c.height && d.y + d.height > c.y;
        return overlapX && overlapY;
    }

    document.addEventListener("keydown", function(e){
        if(e.code == 'Space'){
            if (!게임시작됨) {
                게임시작();
                return;
            }
            // jump only if on ground
            if (dino.y === groundY){
                dino.vy = jumpPower;
            }
        }
    });

    // 버튼 클릭으로 게임 시작
    document.getElementById("startButton").addEventListener("click", 게임시작);
});