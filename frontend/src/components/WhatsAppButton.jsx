const WhatsAppButton = () => {
  const whatsappUrl = 'https://api.whatsapp.com/send?phone=918017019455';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110 flex items-center justify-center"
      data-testid="whatsapp-button"
      aria-label="Contact us on WhatsApp"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M20.52 3.48A11.81 11.81 0 0 0 12.04 0C5.41 0 .04 5.37.04 12c0 2.11.55 4.17 1.6 5.97L0 24l6.18-1.62A11.96 11.96 0 0 0 12.04 24C18.66 24 24 18.63 24 12c0-3.2-1.24-6.2-3.48-8.52zM12.04 22a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.67.96.98-3.58-.24-.37A9.88 9.88 0 0 1 2.04 12c0-5.48 4.47-9.95 10-9.95 2.66 0 5.17 1.03 7.05 2.9A9.9 9.9 0 0 1 22 12c0 5.48-4.47 10-9.96 10zm5.48-7.45c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17 0-.37-.01-.57-.01-.2 0-.53.07-.8.38-.28.3-1.05 1.02-1.05 2.49 0 1.46 1.07 2.88 1.22 3.08.15.2 2.11 3.21 5.11 4.51.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
