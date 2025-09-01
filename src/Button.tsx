type Props = {
    title: string;
    onClick?: () => void;
    disabled?: boolean;
    classes?: string;
}

export const Button = ({
                           title,
                           onClick,
                           classes,
                           disabled
                       }: Props) => {
    return (
        <button
            onClick={onClick}
            className={classes}
            disabled={disabled}
        >
            {title}
        </button>
    );
};
