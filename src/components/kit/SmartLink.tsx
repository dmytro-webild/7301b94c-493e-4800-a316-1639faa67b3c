import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { Link } from "react-router-dom";

const isInternalRoute = (href?: string): href is string =>
  Boolean(href && href.startsWith("/") && !href.startsWith("//"));

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href?: string;
};

const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(
  ({ href = "#", onClick, ...rest }, ref) => {
    if (isInternalRoute(href)) {
      return (
        <Link
          ref={ref}
          to={href}
          onClick={onClick as ((event: MouseEvent<HTMLAnchorElement>) => void) | undefined}
          {...rest}
        />
      );
    }
    return <a ref={ref} href={href} onClick={onClick} {...rest} />;
  },
);

SmartLink.displayName = "SmartLink";

export default SmartLink;
