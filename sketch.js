
<script>
/* =========================
   P5.JS BACKGROUND
========================= */

let particles = [];

function setup(){
  createCanvas(windowWidth, windowHeight);

  for(let i = 0; i < 120; i++){
    particles.push(new Particle());
  }
}

function draw(){
  background(5, 5, 10, 60);

  for(let p of particles){
    p.update();
    p.show();
  }
}

class Particle{
  constructor(){
    this.x = random(width);
    this.y = random(height);
    this.size = random(2,6);
    this.speedY = random(0.5,2);
    this.color = color(
      random(200,255),
      random(20,80),
      random(80,150)
    );
  }

  update(){
    this.y += this.speedY;

    if(this.y > height){
      this.y = 0;
      this.x = random(width);
    }
  }

  show(){
    noStroke();
    fill(this.color);
    ellipse(this.x, this.y, this.size);
  }
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}
    <script src="sketch.js"></script>