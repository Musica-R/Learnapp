export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');
export const salePrice = (p) => Math.round((p.price * (100 - p.discount)) / 100);
