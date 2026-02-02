"use client";

interface WhatsAppButtonProps {
  phoneNumber: string;
  message: string;
}

export default function WhatsAppButton({
  phoneNumber,
  message,
}: WhatsAppButtonProps) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg shadow-green-500/30 hover:bg-green-600 hover:shadow-xl hover:shadow-green-500/40 hover:scale-110 active:scale-100 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 24 24"
        width="30"
        height="30"
        fill="currentColor"
        className="text-white transition-transform group-hover:rotate-12"
      >
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 0 0 1.333 4.993L2 22l5.233-1.239a9.994 9.994 0 0 0 4.779 1.217h.004c5.505 0 9.988-4.478 9.989-9.989.001-2.67-1.039-5.18-2.93-7.066A9.94 9.94 0 0 0 12.012 2zM12.017 19.82h-.004a7.822 7.822 0 0 1-3.986-1.088l-.286-.17-2.964.703.79-2.89-.185-.295a7.836 7.836 0 0 1-1.201-4.113c0-4.316 3.51-7.828 7.833-7.828 2.09 0 4.057.814 5.534 2.292a7.79 7.79 0 0 1 2.278 5.54c0 4.314-3.51 7.829-7.811 7.85zm4.295-5.867c-.236-.118-1.396-.688-1.611-.767-.215-.078-.372-.117-.529.117-.157.236-.608.767-.745.924-.136.156-.273.176-.51.058-.236-.117-1-.368-1.902-1.173-.701-.625-1.175-1.398-1.312-1.633-.137-.235-.015-.362.103-.48.107-.107.236-.274.354-.412.117-.136.157-.235.235-.392.078-.156.039-.294-.02-.411-.059-.118-.529-1.275-.725-1.746-.196-.457-.392-.387-.53-.393l-.45-.008c-.157 0-.412.059-.628.294-.216.236-.824.805-.824 1.962 0 1.157.843 2.275.961 2.432.118.157 1.657 2.532 4.015 3.553.56.243 1.001.389 1.345.5.564.181 1.077.155 1.482.095.452-.067 1.396-.57 1.592-1.12.196-.55.196-1.021.137-1.119-.059-.098-.216-.156-.451-.274z" />
      </svg>
      
      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25" />
    </a>
  );
}
