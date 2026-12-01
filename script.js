document.addEventListener('DOMContentLoaded', function() {
    var sealBtn = document.getElementById('sealBtn');
    var envelope = document.getElementById('envelope');
    var letterSheet = document.getElementById('letterSheet');
    var instructionText = document.getElementById('instructionText');
    var step = 0;

    sealBtn.addEventListener('click', function() {
        if (step !== 0) return;
        step = 1;
        envelope.classList.add('opened');
        instructionText.classList.add('hidden');
    });

    letterSheet.addEventListener('click', function() {
        if (step !== 1) return;
        step = 2;
        envelope.classList.add('pulling-out');

        setTimeout(function() {
            envelope.classList.remove('pulling-out');
            envelope.classList.add('zoomed');
            document.body.appendChild(letterSheet);
            letterSheet.classList.add('fullscreen-open');
        }, 360);
    });

    var canvas = document.getElementById('heartsCanvas');
    var ctx = canvas.getContext('2d');
    var width, height;
    var particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    var colors = [
        'rgba(142, 27, 27, 0.28)',
        'rgba(168, 50, 50, 0.24)',
        'rgba(120, 20, 20, 0.22)',
        'rgba(181, 101, 86, 0.30)'
    ];

    function createParticle(startFromTop) {
        var isSparkle = Math.random() > 0.65;
        return {
            isSparkle: isSparkle,
            x: Math.random() * width,
            y: startFromTop ? -20 - Math.random() * 100 : Math.random() * height,
            size: isSparkle ? Math.random() * 2.5 + 1.5 : Math.random() * 10 + 8,
            speedY: isSparkle ? Math.random() * 0.7 + 0.35 : Math.random() * 1.1 + 0.6,
            swayAmp: Math.random() * 1.2 + 0.4,
            swayFreq: Math.random() * 0.02 + 0.01,
            phase: Math.random() * Math.PI * 2,
            rotation: (Math.random() - 0.5) * 0.5,
            color: isSparkle ? 'rgba(201, 158, 72, 0.55)' : colors[Math.floor(Math.random() * colors.length)]
        };
    }

    for (var i = 0; i < 45; i++) {
        particles.push(createParticle(false));
    }

    function drawHeart(x, y, size, rotation, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.fillStyle = color;
        ctx.beginPath();
        var topCurveHeight = size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
        ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.4, 0, size);
        ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.4, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
        ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            p.y += p.speedY;
            p.phase += p.swayFreq;
            var currentX = p.x + Math.sin(p.phase) * 20 * p.swayAmp;

            if (p.isSparkle) {
                ctx.save();
                ctx.globalAlpha = 0.4 + Math.sin(p.phase * 2) * 0.4;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(currentX, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            } else {
                drawHeart(currentX, p.y, p.size, p.rotation + Math.sin(p.phase) * 0.15, p.color);
            }

            if (p.y > height + 30) {
                particles[i] = createParticle(true);
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
});
