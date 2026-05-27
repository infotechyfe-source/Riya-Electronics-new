export const calculatePricing = (
    subtotal: number
) => {

    const deliveryFee =
        subtotal > 0 ? 99 : 0;

    const taxRate = 0.05;

    const tax =
        subtotal * taxRate;

    const savings =
        subtotal > 50000 ? 1500 : 0;

    const grandTotal =
        subtotal +
        deliveryFee +
        tax -
        savings;

    return {
        subtotal,
        deliveryFee,
        tax,
        savings,
        grandTotal,
    };
};