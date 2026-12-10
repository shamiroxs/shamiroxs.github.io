
export function showWelcomeScreen() {
    return new Promise((resolve) => {

        // Inject welcome screen styles
        const style = document.createElement('style');

        style.textContent = `
            #welcome-screen {
                position: fixed;
                inset: 0;
                z-index: 99999;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: column;
                background: #080808;
                color: white;
                font-family: 'Orbitron', sans-serif;
                opacity: 1;
                transition: opacity 0.8s ease;
            }

            #enter-button {
                padding: 20px 40px;
                border: 2px solid rgba(255,255,255,0.6);
                border-radius: 12px;
                background: rgba(255,255,255,0.08);
                backdrop-filter: blur(12px);
                color: white;
                font-family: 'Press Start 2P', cursive;
                font-size: 12px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            #enter-button:hover {
                background: white;
                color: black;
                box-shadow: 0 0 25px rgba(255,255,255,0.5);
                transform: scale(1.05);
            }

            #enter-button:disabled {
                opacity: 0.6;
                cursor: wait;
            }

            @media (max-width: 600px) {
                #enter-button {
                    font-size: 10px;
                    padding: 18px 25px;
                }
            }
        `;

        document.head.appendChild(style);

        // Create welcome screen
        const welcomeScreen = document.createElement('div');
        welcomeScreen.id = 'welcome-screen';

        welcomeScreen.innerHTML = `
            <h1 style="
                font-size: clamp(24px, 5vw, 48px);
                margin-bottom: 40px;
                text-align: center;
            ">
                SHAMIR'S BALLOON
            </h1>

            <button id="enter-button">
                CLICK TO ENTER
            </button>

            <p style="
                margin-top: 25px;
                font-size: 10px;
                color: #777;
                letter-spacing: 2px;
            ">
                AN INTERACTIVE 3D EXPERIENCE
            </p>
        `;

        document.body.appendChild(welcomeScreen);

        // Handle enter button
        const enterButton = document.getElementById('enter-button');

        enterButton.addEventListener('click', async () => {

            enterButton.disabled = true;
            enterButton.textContent = 'ENTERING...';

            welcomeScreen.style.opacity = '0';

            await new Promise(resolve => setTimeout(resolve, 800));

            welcomeScreen.remove();
            style.remove();

            resolve();
        });
    });
}
