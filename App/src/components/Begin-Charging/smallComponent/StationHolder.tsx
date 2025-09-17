type DivProps = React.HTMLAttributes<HTMLDivElement>;

const StationHolder: React.FC<DivProps> = ({ children, ...rest }) => {
  return <div {...rest}>{children}</div>;
};
export default StationHolder;
