document.addEventListener('DOMContentLoaded', () => {
    const claimBtn = document.getElementById('claim-btn');
    const appContainer = document.getElementById('app-container');
    const coinContainer = document.getElementById('coin-container');

    // --- THREE.JS SETUP FOR THE COIN ---
    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, coinContainer.clientWidth / coinContainer.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); // alpha: true makes background transparent
    
    renderer.setSize(coinContainer.clientWidth, coinContainer.clientHeight);
    coinContainer.appendChild(renderer.domElement);

    // 2. Lighting (Crucial for making it look like silver)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Adding a blue point light to reflect the "Sapphire" aesthetic
    const sapphireLight = new THREE.PointLight(0x0f52ba, 2, 50);
    sapphireLight.position.set(-5, 0, 5);
    scene.add(sapphireLight);

    // 3. The Coin Geometry & Material (Placeholder Silver Disc)
    const geometry = new THREE.CylinderGeometry(2, 2, 0.2, 64);
    const material = new THREE.MeshStandardMaterial({ 
        color: 0xc0c0c0, // Silver
        metalness: 1.0, 
        roughness: 0.3 
    });
    
    const coin = new THREE.Mesh(geometry, material);
    // Rotate it so the flat side faces the camera initially
    coin.rotation.x = Math.PI / 2; 
    scene.add(coin);

    camera.position.z = 8;

    // 4. Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Slowly rotate the coin
        coin.rotation.z += 0.01;
        coin.rotation.x += 0.005;

        renderer.render(scene, camera);
    }
    animate();

    // --- THE BURN & REVEAL LOGIC ---
    claimBtn.addEventListener('click', () => {
        // Prevent double clicking
        claimBtn.disabled = true;

        // Phase 1: Trigger the burn effect
        appContainer.classList.add('is-burning');

        // Phase 2: After the burn animation finishes, reveal the coin
        setTimeout(() => {
            // Remove the burn overlay so it doesn't block the coin
            document.getElementById('burn-overlay').style.display = 'none';
            document.getElementById('invitation-card').style.display = 'none';
            
            // Trigger the reveal phase
            appContainer.classList.remove('is-burning');
            appContainer.classList.add('is-revealed');
            
        }, 2000); // 2 seconds matches the CSS transition time
    });

    // Handle Window Resizing for the 3D Canvas
    window.addEventListener('resize', () => {
        camera.aspect = coinContainer.clientWidth / coinContainer.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(coinContainer.clientWidth, coinContainer.clientHeight);
    });
});
