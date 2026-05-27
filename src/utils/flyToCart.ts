export const flyToCart = (imgElement: HTMLImageElement) => {
  const cart = document.getElementById("cart-icon");

  if (!cart || !imgElement) return;

  // Image position
  const imgRect = imgElement.getBoundingClientRect();

  // Cart position
  const cartRect = cart.getBoundingClientRect();

  // Create flying image
  const flyingImg = imgElement.cloneNode(true) as HTMLImageElement;

  flyingImg.style.position = "fixed";

  // START POSITION
  flyingImg.style.top = `${imgRect.top}px`;
  flyingImg.style.left = `${imgRect.left}px`;

  flyingImg.style.width = `${imgRect.width}px`;
  flyingImg.style.height = `${imgRect.height}px`;

  flyingImg.style.objectFit = "cover";

  flyingImg.style.borderRadius = "20px";

  flyingImg.style.pointerEvents = "none";

  flyingImg.style.zIndex = "999999";

  flyingImg.style.transition =
    "all 0.9s cubic-bezier(0.22, 1, 0.36, 1)";

  flyingImg.style.willChange =
    "transform, top, left, width, height, opacity";

  flyingImg.style.boxShadow =
    "0 20px 50px rgba(0,0,0,0.25)";

  document.body.appendChild(flyingImg);

  // FORCE browser paint
  flyingImg.getBoundingClientRect();

  // Cart CENTER
  const cartCenterX =
    cartRect.left + cartRect.width / 2;

  const cartCenterY =
    cartRect.top + cartRect.height / 2;

  requestAnimationFrame(() => {
    flyingImg.style.top = `${cartCenterY}px`;

    flyingImg.style.left = `${cartCenterX}px`;

    flyingImg.style.width = "20px";

    flyingImg.style.height = "20px";

    flyingImg.style.opacity = "0.15";

    // IMPORTANT
    flyingImg.style.transform =
      "translate(-50%, -50%) scale(0.15)";
  });

  setTimeout(() => {
    flyingImg.remove();

    // Premium bounce animation
    cart.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.25)" },
        { transform: "scale(0.92)" },
        { transform: "scale(1)" },
      ],
      {
        duration: 550,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      }
    );
  }, 900);
};