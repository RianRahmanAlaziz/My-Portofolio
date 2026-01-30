const Button = ({ children, variation, ...props }) => (
    <button
        {...props}
        className={`title mr-3 cursor-pointer rounded-2xl px-8 py-2 shadow-md transition duration-300 ease-in-out ${variation === "primary"
            ? "bg-[#2a2a31] hover:bg-transparent border-transparent hover:border-[#2a2a31] border-2 text-[#fdfcfb] hover:text-[#2a2a31] box-border"
            : "transparent border-2 border-[#2a2a31] text-[#2a2a31] hover:bg-[#2a2a31] hover:text-[#fdfcfb] box-border"
            }`}>
        {children}
    </button>
);

export default Button;