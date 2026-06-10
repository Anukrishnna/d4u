export const PHONE_NUMBER = "918848470350";

export const EMAIL_ADDRESS = "d4ubranding@gmail.com";

export function whatsappLink() {
  return `https://wa.me/${PHONE_NUMBER}`;
}

export function emailLink() {
  return `mailto:${EMAIL_ADDRESS}`;
}

export function quoteLink() {

  const message =
    "Hi D4U Designs, I would like to get a custom quote for my brand. Please share more details.";

  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;

}