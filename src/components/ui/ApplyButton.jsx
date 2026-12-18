import Button from "./Button";
import { STUDENT_APPLICATION_URL } from "../../config/site";

/**
 * Every "Apply" / "Become a Student" button uses this component so they all
 * open the same Google registration form (configured in src/config/site.js).
 * Until a form URL is configured, it links to the /apply page instead.
 */
export default function ApplyButton({ children = "Apply Now", ...props }) {
  if (STUDENT_APPLICATION_URL) {
    return (
      <Button href={STUDENT_APPLICATION_URL} {...props}>
        {children}
      </Button>
    );
  }
  return (
    <Button to="/apply" {...props}>
      {children}
    </Button>
  );
}
