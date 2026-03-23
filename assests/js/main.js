const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const inputW = document.getElementById("canvasW");
const inputH = document.getElementById("canvasH");

let circles = [];
const gravity = 0.25; // Gravedad tipo pelota real (hacia abajo)

class Ball {
    constructor(x, y, radius, color) {
        this.posX = x;
        this.posY = y;
        this.radius = radius;
        this.color = color;

        // Velocidad aleatoria inicial (para que salgan disparadas)
        this.dx = (Math.random() - 0.5) * 12;
        this.dy = (Math.random() - 0.5) * 12;
    }

    draw(context) {
        context.beginPath();
        let grad = context.createRadialGradient(
            this.posX - this.radius*0.3, this.posY - this.radius*0.3, this.radius*0.1,
            this.posX, this.posY, this.radius
        );
        grad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
        grad.addColorStop(0.5, this.color);
        grad.addColorStop(1, "rgba(255, 255, 255, 0.1)");

        context.fillStyle = grad;
        context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = "rgba(255, 255, 255, 0.4)";
        context.stroke();
        context.closePath();
    }

    update(context) {
        // Aplicar gravedad
        this.dy += gravity;

        // Aplicar movimiento
        this.posX += this.dx;
        this.posY += this.dy;

        // Rebotes en X
        if (this.posX + this.radius > canvas.width || this.posX - this.radius < 0) {
            this.dx *= -0.85; // Pierde un poco de velocidad al chocar
            this.posX = this.posX < this.radius ? this.radius : canvas.width - this.radius;
        }

        // Rebotes en Y
        if (this.posY + this.radius > canvas.height || this.posY - this.radius < 0) {
            this.dy *= -0.75; // Rebote elástico
            this.posY = this.posY < this.radius ? this.radius : canvas.height - this.radius;
        }

        this.draw(context);
    }
}

function generarCirculos() {
    canvas.width = inputW.value;
    canvas.height = inputH.value;
    
    circles = [];
    let n = document.getElementById("numCircles").value;

    for (let i = 0; i < n; i++) {
        let r = Math.random() * 20 + 10;
        let x, y;

        // Lógica de lanzamiento aleatorio (0: Arriba, 1: Abajo, 2: Izquierda, 3: Derecha)
        let side = Math.floor(Math.random() * 4);

        switch(side) {
            case 0: // Desde Arriba
                x = Math.random() * canvas.width;
                y = -r;
                break;
            case 1: // Desde Abajo
                x = Math.random() * canvas.width;
                y = canvas.height + r;
                break;
            case 2: // Desde la Izquierda
                x = -r;
                y = Math.random() * canvas.height;
                break;
            case 3: // Desde la Derecha
                x = canvas.width + r;
                y = Math.random() * canvas.height;
                break;
        }

        let color = `hsla(${Math.random() * 360}, 80%, 65%, 0.5)`;
        circles.push(new Ball(x, y, r, color));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    circles.forEach(c => c.update(ctx));
    requestAnimationFrame(animate);
}

generarCirculos();
animate();