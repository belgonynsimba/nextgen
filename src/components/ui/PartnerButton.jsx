import Button from "./Button";
import { PARTNER_APPLICATION_URL } from "../../config/site";

/**
 * Every "Become a Partner" button uses this component so they all open the
 * same Google partnership form (configured in src/config/site.js).
 * Without a configured URL it links to the partner section of /partners.
 */
export default function PartnerButton({ children = "Become a Partner", ...props }) {
  if (PARTNER_APPLICATION_URL) {
    return (
      <Button href={PARTNER_APPLICATION_URL} {...props}>
        {children}
      </Button>
    );
  }
  return (
    <Button to="/partners#partner-form" {...props}>
      {children}
    </Button>
  );
}
