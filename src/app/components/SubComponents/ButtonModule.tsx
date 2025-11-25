

// CommonTabButton.tsx
interface CommonTabButtonProps {
  label: string;
  buttonStyle: string;
  onClick?: () => void;
type?: "button" | "submit" | "reset"
}

const CommonTabButton: React.FC<CommonTabButtonProps> = ({ label, buttonStyle, onClick ,   type = "button", }) => {
  return (
    <button
      type={type}
    //   onClick={onClick}
      onClick={type === 'button' ? onClick : undefined}
      className={buttonStyle}
    >
      {label}
    </button>
  );
};

export default CommonTabButton;
