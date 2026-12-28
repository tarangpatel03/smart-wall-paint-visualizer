import { Alert } from "./Alert";
import { Button } from "./Button";

export interface AdminLoadErrorProps {
  title: string;
  onRetry: () => void;
}

// Shown in place of an admin page's content when it could not be loaded.
export const AdminLoadError = ({ title, onRetry }: AdminLoadErrorProps) => (
  <Alert variant="error" title={title}>
    <p>
      Something went wrong on our side. Check your connection and try again.
    </p>
    <Button variant="outline" size="sm" className="mt-2" onClick={onRetry}>
      Try again
    </Button>
  </Alert>
);
